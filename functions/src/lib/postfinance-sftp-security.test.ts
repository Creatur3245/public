import { createPostfinanceHostVerifier } from './postfinance-sftp-security';

describe('PostFinance SFTP host fingerprint verification', () => {
	const pin = 'a'.repeat(64);

	test('accepts only the exact SHA-256 host key digest', () => {
		const verify = createPostfinanceHostVerifier(pin);
		expect(verify(pin)).toBe(true);
		expect(verify(pin.toUpperCase())).toBe(true);
		expect(verify('b'.repeat(64))).toBe(false);
		expect(verify('not-a-fingerprint')).toBe(false);
		expect(verify(Buffer.from(pin, 'hex'))).toBe(false);
	});

	test.each([undefined, '', 'a'.repeat(63), 'g'.repeat(64)])(
		'rejects missing or malformed configured pins: %s',
		(value) => {
			expect(() => createPostfinanceHostVerifier(value)).toThrow(/POSTFINANCE_FTP_HOST_KEY_SHA256/);
		},
	);
});
