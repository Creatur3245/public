import {
	parsePostfinanceXml,
	POSTFINANCE_CAMT_NAMESPACE,
	POSTFINANCE_XML_MAX_BYTES,
} from './postfinance-xml';

describe('strict PostFinance CAMT XML parsing', () => {
	const validDocument = (inner = '') =>
		`<?xml version="1.0"?><Document xmlns="${POSTFINANCE_CAMT_NAMESPACE}">${inner}</Document>`;

	test('accepts a well-formed CAMT.054 document with the expected namespace', () => {
		const document = parsePostfinanceXml(validDocument());
		expect(document.documentElement.localName).toBe('Document');
		expect(document.documentElement.namespaceURI).toBe(POSTFINANCE_CAMT_NAMESPACE);
	});

	test('rejects empty and oversized input before parsing', () => {
		expect(() => parsePostfinanceXml('')).toThrow(/empty/);
		expect(() =>
			parsePostfinanceXml(' '.repeat(POSTFINANCE_XML_MAX_BYTES + 1)),
		).toThrow(/10,?485,?760-byte limit/);
	});

	test('rejects DTD and entity declarations', () => {
		expect(() =>
			parsePostfinanceXml(`<!DOCTYPE Document [<!ENTITY x "y">]>${validDocument('&x;')}`),
		).toThrow(/DTD or entity declarations/);
	});

	test('rejects malformed XML rather than importing a recovered partial tree', () => {
		expect(() =>
			parsePostfinanceXml(validDocument('<Ntry></Document>')),
		).toThrow(/not well-formed/);
	});

	test('rejects a document with the wrong root namespace', () => {
		expect(() =>
			parsePostfinanceXml('<Document xmlns="urn:wrong"><Ntry/></Document>'),
		).toThrow(/unexpected CAMT.054/);
	});
});
