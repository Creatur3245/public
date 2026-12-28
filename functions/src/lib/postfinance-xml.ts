import xmldom from '@xmldom/xmldom';

export const POSTFINANCE_XML_MAX_BYTES = 10 * 1024 * 1024;
export const POSTFINANCE_CAMT_NAMESPACE = 'urn:iso:std:iso:20022:tech:xsd:camt.054.001.08';

export function assertPostfinanceXmlSize(byteLength: number): void {
	if (!Number.isSafeInteger(byteLength) || byteLength <= 0) {
		throw new Error('PostFinance XML byte length must be a positive safe integer.');
	}
	assertPostfinanceXmlSize(byteLength);
}

/**
 * Parse a bounded CAMT.054 document strictly.
 *
 * PostFinance files do not require DTD/entity declarations. Rejecting them
 * and rejecting every parser diagnostic prevents recovery-mode parsing from
 * silently importing a partial transaction tree.
 */
export function parsePostfinanceXml(xml: string) {
	const byteLength = Buffer.byteLength(xml, 'utf8');
	if (byteLength === 0) {
		throw new Error('PostFinance XML file is empty.');
	}
	if (byteLength > POSTFINANCE_XML_MAX_BYTES) {
		throw new Error(`PostFinance XML exceeds the ${POSTFINANCE_XML_MAX_BYTES}-byte limit.`);
	}
	if (/<!DOCTYPE\b|<!ENTITY\b/i.test(xml)) {
		throw new Error('PostFinance XML must not contain DTD or entity declarations.');
	}

	const diagnostics: string[] = [];
	const parser = new xmldom.DOMParser({
		errorHandler: {
			warning: (message: string) => diagnostics.push(message),
			error: (message: string) => diagnostics.push(message),
			fatalError: (message: string) => diagnostics.push(message),
		},
	});
	const document = parser.parseFromString(xml, 'text/xml');
	if (diagnostics.length > 0) {
		throw new Error(`PostFinance XML is not well-formed: ${diagnostics[0]}`);
	}
	if (
		!document?.documentElement ||
		document.documentElement.localName !== 'Document' ||
		document.documentElement.namespaceURI !== POSTFINANCE_CAMT_NAMESPACE
	) {
		throw new Error('PostFinance XML has an unexpected CAMT.054 document root or namespace.');
	}
	return document;
}
