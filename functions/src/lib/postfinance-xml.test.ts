import {
	assertPostfinanceXmlSize,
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

	test('accepts only positive safe byte sizes within the configured limit', () => {
		expect(() => assertPostfinanceXmlSize(1)).not.toThrow();
		expect(() => assertPostfinanceXmlSize(POSTFINANCE_XML_MAX_BYTES)).not.toThrow();
		for (const invalidSize of [0, -1, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER + 1]) {
			expect(() => assertPostfinanceXmlSize(invalidSize)).toThrow(/positive safe integer/);
		}
		expect(() => assertPostfinanceXmlSize(POSTFINANCE_XML_MAX_BYTES + 1)).toThrow(/byte limit/);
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

	test('parses nested namespace declarations without losing inherited namespace bindings', () => {
		const depth = 256;
		const nested = Array.from({ length: depth }, (_, index) => {
			const prefix = `p${index}`;
			return `<${prefix}:Ntry xmlns:${prefix}="urn:test:${index}">`;
		}).join('');
		const closing = Array.from({ length: depth }, (_, index) => `</p${depth - index - 1}:Ntry>`).join('');
		const document = parsePostfinanceXml(validDocument(nested + closing));
		expect(document.documentElement.localName).toBe('Document');
	});

	test('parses a bounded element with many distinct attributes', () => {
		const attributes = Array.from({ length: 256 }, (_, index) => `a${index}="v${index}"`).join(' ');
		const document = parsePostfinanceXml(validDocument(`<Ntry ${attributes}/>`));
		expect(document.getElementsByTagName('Ntry')).toHaveLength(1);
	});

	test('rejects a document with the wrong root namespace', () => {
		expect(() =>
			parsePostfinanceXml('<Document xmlns="urn:wrong"><Ntry/></Document>'),
		).toThrow(/unexpected CAMT.054/);
	});
});
