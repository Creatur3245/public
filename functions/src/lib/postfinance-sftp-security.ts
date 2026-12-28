import { timingSafeEqual } from 'crypto';

/**
 * Build a fail-closed SSH host verifier from an out-of-band SHA-256 pin.
 * ssh2 passes the host key digest as lowercase/uppercase hexadecimal when
 * hostHash is set to "sha256". Missing or malformed pins are configuration
 * errors; an unrecognized server key is rejected.
 */
export function createPostfinanceHostVerifier(
	expectedFingerprint: string | undefined,
): (serverFingerprint: string | Buffer) => boolean {
	const expected = expectedFingerprint?.trim().toLowerCase();
	if (!expected || !/^[a-f0-9]{64}$/.test(expected)) {
		throw new Error(
			'POSTFINANCE_FTP_HOST_KEY_SHA256 must be configured as a 64-character SHA-256 hex digest obtained out of band.',
		);
	}
	const expectedBytes = Buffer.from(expected, 'hex');

	return (serverFingerprint: string | Buffer): boolean => {
		if (typeof serverFingerprint !== 'string' || !/^[a-f0-9]{64}$/i.test(serverFingerprint)) {
			return false;
		}
		const actualBytes = Buffer.from(serverFingerprint, 'hex');
		return actualBytes.length === expectedBytes.length && timingSafeEqual(actualBytes, expectedBytes);
	};
}
