import { DateTime } from 'luxon';
import SFTPClient from 'ssh2-sftp-client';
import { withFile } from 'tmp-promise';
import xpath from 'xpath';
import { FirestoreAdmin } from '../../../shared/src/firebase/admin/FirestoreAdmin';
import { StorageAdmin } from '../../../shared/src/firebase/admin/StorageAdmin';
import { toFirebaseAdminTimestamp } from '../../../shared/src/firebase/admin/utils';
import {
	BankWireContribution,
	CONTRIBUTION_FIRESTORE_PATH,
	ContributionSourceKey,
	StatusKey,
} from '../../../shared/src/types/contribution';
import { Currency } from '../../../shared/src/types/currency';
import { User, USER_FIRESTORE_PATH } from '../../../shared/src/types/user';
import {
	POSTFINANCE_FTP_HOST,
	POSTFINANCE_FTP_HOST_KEY_SHA256,
	POSTFINANCE_FTP_PORT,
	POSTFINANCE_FTP_RSA_PRIVATE_KEY_BASE64,
	POSTFINANCE_FTP_USER,
} from '../config';
import { parsePostfinanceAmount } from './postfinance-amount';
import { createPostfinanceHostVerifier } from './postfinance-sftp-security';
import { assertPostfinanceXmlSize, parsePostfinanceXml } from './postfinance-xml';

export class PostfinancePaymentsFileHandler {
	private storageAdmin: StorageAdmin;
	private firestoreAdmin: FirestoreAdmin;
	private readonly bucketName;
	private readonly xmlSelectExpression = '//ns:BkToCstmrDbtCdtNtfctn/ns:Ntfctn/ns:Ntry/ns:NtryDtls/ns:TxDtls';

	constructor(bucketName: string) {
		this.storageAdmin = new StorageAdmin();
		this.firestoreAdmin = new FirestoreAdmin();
		this.bucketName = bucketName;
	}

	/**
	 * Imports payment files from the Postfinance SFTP server to the payments files storage bucket
	 */
	async importPaymentFiles() {
		const sftp = new SFTPClient();
		const bucket = this.storageAdmin.storage.bucket(this.bucketName);
		const files = (await bucket.getFiles())[0].map((file) => file.name);
		const hostVerifier = createPostfinanceHostVerifier(POSTFINANCE_FTP_HOST_KEY_SHA256);

		await sftp.connect({
			hostHash: 'sha256',
			hostVerifier,
			host: POSTFINANCE_FTP_HOST,
			port: Number(POSTFINANCE_FTP_PORT),
			username: POSTFINANCE_FTP_USER,
			privateKey: atob(POSTFINANCE_FTP_RSA_PRIVATE_KEY_BASE64),
		});
		try {
			const sftpFiles = await sftp.list('/yellow-net-reports');
			for (const file of sftpFiles) {
				if (file.type !== '-' || !/^[A-Za-z0-9._-]+\.xml$/i.test(file.name)) {
					console.warn(`Skipped non-regular or unsafe PostFinance filename: ${file.name}`);
					continue;
				}
				if (files.includes(file.name)) {
					console.info(`Skipped copying file ${file.name} because it already exists in ${this.bucketName} bucket`);
					continue;
				}

				await withFile(async ({ path }) => {
					await sftp.get(`/yellow-net-reports/${file.name}`, path);
					await this.storageAdmin.uploadFile({
						bucket,
						sourceFilePath: path,
						destinationFilePath: file.name,
					});
					console.info(`Successfully copied ${file.name} to ${this.bucketName} bucket`);
				});
			}
		} finally {
			await sftp.end();
		}
	}

	/**
	 * Processes a payment file from the payments files storage bucket
	 * @param fileName The name of the file to process
	 */
	async processPaymentFile(fileName: string): Promise<void> {
		if (!fileName.startsWith('camt.054_P_')) {
			console.info(`Skipped processing ${fileName} because it does not contain relevant payment data`);
			return;
		}

		const bucket = this.storageAdmin.storage.bucket(this.bucketName);
		const paymentFile = bucket.file(fileName);
		const [metadata] = await paymentFile.getMetadata();
		const declaredSize = Number(metadata.size);
		assertPostfinanceXmlSize(declaredSize);
		const [data] = await paymentFile.download();
		if (data.byteLength !== declaredSize) {
			throw new Error('PostFinance XML size changed between metadata inspection and download.');
		}
		const xmlString = data.toString('utf8');
		const xmlDoc = parsePostfinanceXml(xmlString);
		const select = xpath.useNamespaces({ ns: 'urn:iso:std:iso:20022:tech:xsd:camt.054.001.08' });
		const nodes = select(this.xmlSelectExpression, xmlDoc) as Node[];
		if (nodes.length === 0) {
			throw new Error(`PostFinance file ${fileName} contains no transaction details.`);
		}

		for (const node of nodes) {
			const transactionId = select('string(//ns:Refs/ns:EndToEndId)', node) as string;
			const referenceId = select('string(//ns:RmtInf/ns:Strd/ns:CdtrRefInf/ns:Ref)', node) as string;
			const direction = select('string(ancestor::ns:Ntry/ns:CdtDbtInd)', node) as string;
			if (direction !== 'CRDT') {
				console.info(`Skipped non-credit PostFinance entry ${transactionId || '<missing-id>'}.`);
				continue;
			}
			if (!/^[A-Za-z0-9._:-]{1,128}$/.test(transactionId)) {
				throw new Error('PostFinance transaction ID is missing or malformed.');
			}
			if (!/^\d{27}$/.test(referenceId)) {
				throw new Error('PostFinance creditor reference must be exactly 27 digits.');
			}
			const userReferenceId = Number(referenceId.slice(7, 20));
			if (!Number.isSafeInteger(userReferenceId)) {
				throw new Error('PostFinance user reference is not a safe integer.');
			}

			const currency = (select('string(//ns:Amt/@Ccy)', node) as string).toUpperCase();
			const amountText = select('string(//ns:Amt)', node) as string;
			const normalized = parsePostfinanceAmount(amountText, currency);
			const contribution: BankWireContribution = {
				reference_id: referenceId,
				transaction_id: transactionId,
				monthly_interval: Number(referenceId.slice(20, 22)),
				currency: normalized.currency as Currency,
				amount: normalized.amountChf,
				amount_chf: normalized.amountChf,
				fees_chf: 0,
				amount_minor_units: normalized.amountMinorUnits,
				currency_exponent: normalized.currencyExponent,
				settlement_currency: 'CHF',
				settlement_amount_minor_units: normalized.amountMinorUnits,
				settlement_fee_minor_units: '0',
				settlement_currency_exponent: 2,
				status: StatusKey.SUCCEEDED,
				created: toFirebaseAdminTimestamp(DateTime.now()),
				source: ContributionSourceKey.WIRE_TRANSFER,
				raw_content: node.toString(),
			};

			const user = await this.firestoreAdmin.findFirst<User>(USER_FIRESTORE_PATH, (q) =>
				q.where('payment_reference_id', '==', userReferenceId),
			);
			const contributionRef = user
				? user.ref.collection(CONTRIBUTION_FIRESTORE_PATH).doc(transactionId)
				: this.firestoreAdmin.collection(CONTRIBUTION_FIRESTORE_PATH).doc(transactionId);
			try {
				await contributionRef.create(contribution);
			} catch (error) {
				const code = (error as { code?: unknown })?.code;
				if (code !== 6 && code !== '6' && code !== 'already-exists') {
					throw error;
				}
				const existing = await contributionRef.get();
				if (existing.get('raw_content') !== contribution.raw_content) {
					throw new Error(
						`Conflicting PostFinance transaction ID ${transactionId}; existing record was not overwritten.`,
					);
				}
				console.info(`Skipped exact duplicate PostFinance transaction ${transactionId}.`);
			}
		}
	}
}
