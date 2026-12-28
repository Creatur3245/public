/**
 * ISO 4217 minor-unit snapshot.
 * Source: SIX Group ISO 4217 Maintenance Agency List One, edition 2026-09-17.
 * Mirror: unitsml/iso4217 @ e25cc87b73c5b850ae254de2c2ddaa3bc1e7e64f.
 * Refresh from the official SIX XML and review the full diff; do not assume 2 decimals for unknown codes.
 */
export const ISO4217_SNAPSHOT_DATE = "2026-09-17";
export const ISO4217_ENTRY_COUNT = 178;
export const ISO4217_SOURCE =
  "https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml";

type CurrencyMeta = { exponent: number | null; isFund: boolean };

const CURRENCY_META: Readonly<Record<string, CurrencyMeta>> = {
	AED: { exponent: 2, isFund: false },
	AFN: { exponent: 2, isFund: false },
	ALL: { exponent: 2, isFund: false },
	AMD: { exponent: 2, isFund: false },
	AOA: { exponent: 2, isFund: false },
	ARS: { exponent: 2, isFund: false },
	AUD: { exponent: 2, isFund: false },
	AWG: { exponent: 2, isFund: false },
	AZN: { exponent: 2, isFund: false },
	BAM: { exponent: 2, isFund: false },
	BBD: { exponent: 2, isFund: false },
	BDT: { exponent: 2, isFund: false },
	BHD: { exponent: 3, isFund: false },
	BIF: { exponent: 0, isFund: false },
	BMD: { exponent: 2, isFund: false },
	BND: { exponent: 2, isFund: false },
	BOB: { exponent: 2, isFund: false },
	BOV: { exponent: 2, isFund: true },
	BRL: { exponent: 2, isFund: false },
	BSD: { exponent: 2, isFund: false },
	BTN: { exponent: 2, isFund: false },
	BWP: { exponent: 2, isFund: false },
	BYN: { exponent: 2, isFund: false },
	BZD: { exponent: 2, isFund: false },
	CAD: { exponent: 2, isFund: false },
	CDF: { exponent: 2, isFund: false },
	CHE: { exponent: 2, isFund: true },
	CHF: { exponent: 2, isFund: false },
	CHW: { exponent: 2, isFund: true },
	CLF: { exponent: 4, isFund: true },
	CLP: { exponent: 0, isFund: false },
	CNY: { exponent: 2, isFund: false },
	COP: { exponent: 2, isFund: false },
	COU: { exponent: 2, isFund: true },
	CRC: { exponent: 2, isFund: false },
	CUP: { exponent: 2, isFund: false },
	CVE: { exponent: 2, isFund: false },
	CZK: { exponent: 2, isFund: false },
	DJF: { exponent: 0, isFund: false },
	DKK: { exponent: 2, isFund: false },
	DOP: { exponent: 2, isFund: false },
	DZD: { exponent: 2, isFund: false },
	EGP: { exponent: 2, isFund: false },
	ERN: { exponent: 2, isFund: false },
	ETB: { exponent: 2, isFund: false },
	EUR: { exponent: 2, isFund: false },
	FJD: { exponent: 2, isFund: false },
	FKP: { exponent: 2, isFund: false },
	GBP: { exponent: 2, isFund: false },
	GEL: { exponent: 2, isFund: false },
	GHS: { exponent: 2, isFund: false },
	GIP: { exponent: 2, isFund: false },
	GMD: { exponent: 2, isFund: false },
	GNF: { exponent: 0, isFund: false },
	GTQ: { exponent: 2, isFund: false },
	GYD: { exponent: 2, isFund: false },
	HKD: { exponent: 2, isFund: false },
	HNL: { exponent: 2, isFund: false },
	HTG: { exponent: 2, isFund: false },
	HUF: { exponent: 2, isFund: false },
	IDR: { exponent: 2, isFund: false },
	ILS: { exponent: 2, isFund: false },
	INR: { exponent: 2, isFund: false },
	IQD: { exponent: 3, isFund: false },
	IRR: { exponent: 2, isFund: false },
	ISK: { exponent: 0, isFund: false },
	JMD: { exponent: 2, isFund: false },
	JOD: { exponent: 3, isFund: false },
	JPY: { exponent: 0, isFund: false },
	KES: { exponent: 2, isFund: false },
	KGS: { exponent: 2, isFund: false },
	KHR: { exponent: 2, isFund: false },
	KMF: { exponent: 0, isFund: false },
	KPW: { exponent: 2, isFund: false },
	KRW: { exponent: 0, isFund: false },
	KWD: { exponent: 3, isFund: false },
	KYD: { exponent: 2, isFund: false },
	KZT: { exponent: 2, isFund: false },
	LAK: { exponent: 2, isFund: false },
	LBP: { exponent: 2, isFund: false },
	LKR: { exponent: 2, isFund: false },
	LRD: { exponent: 2, isFund: false },
	LSL: { exponent: 2, isFund: false },
	LYD: { exponent: 3, isFund: false },
	MAD: { exponent: 2, isFund: false },
	MDL: { exponent: 2, isFund: false },
	MGA: { exponent: 2, isFund: false },
	MKD: { exponent: 2, isFund: false },
	MMK: { exponent: 2, isFund: false },
	MNT: { exponent: 2, isFund: false },
	MOP: { exponent: 2, isFund: false },
	MRU: { exponent: 2, isFund: false },
	MUR: { exponent: 2, isFund: false },
	MVR: { exponent: 2, isFund: false },
	MWK: { exponent: 2, isFund: false },
	MXN: { exponent: 2, isFund: false },
	MXV: { exponent: 2, isFund: true },
	MYR: { exponent: 2, isFund: false },
	MZN: { exponent: 2, isFund: false },
	NAD: { exponent: 2, isFund: false },
	NGN: { exponent: 2, isFund: false },
	NIO: { exponent: 2, isFund: false },
	NOK: { exponent: 2, isFund: false },
	NPR: { exponent: 2, isFund: false },
	NZD: { exponent: 2, isFund: false },
	OMR: { exponent: 3, isFund: false },
	PAB: { exponent: 2, isFund: false },
	PEN: { exponent: 2, isFund: false },
	PGK: { exponent: 2, isFund: false },
	PHP: { exponent: 2, isFund: false },
	PKR: { exponent: 2, isFund: false },
	PLN: { exponent: 2, isFund: false },
	PYG: { exponent: 0, isFund: false },
	QAR: { exponent: 2, isFund: false },
	RON: { exponent: 2, isFund: false },
	RSD: { exponent: 2, isFund: false },
	RUB: { exponent: 2, isFund: false },
	RWF: { exponent: 0, isFund: false },
	SAR: { exponent: 2, isFund: false },
	SBD: { exponent: 2, isFund: false },
	SCR: { exponent: 2, isFund: false },
	SDG: { exponent: 2, isFund: false },
	SEK: { exponent: 2, isFund: false },
	SGD: { exponent: 2, isFund: false },
	SHP: { exponent: 2, isFund: false },
	SLE: { exponent: 2, isFund: false },
	SOS: { exponent: 2, isFund: false },
	SRD: { exponent: 2, isFund: false },
	SSP: { exponent: 2, isFund: false },
	STN: { exponent: 2, isFund: false },
	SVC: { exponent: 2, isFund: false },
	SYP: { exponent: 2, isFund: false },
	SZL: { exponent: 2, isFund: false },
	THB: { exponent: 2, isFund: false },
	TJS: { exponent: 2, isFund: false },
	TMT: { exponent: 2, isFund: false },
	TND: { exponent: 3, isFund: false },
	TOP: { exponent: 2, isFund: false },
	TRY: { exponent: 2, isFund: false },
	TTD: { exponent: 2, isFund: false },
	TWD: { exponent: 2, isFund: false },
	TZS: { exponent: 2, isFund: false },
	UAH: { exponent: 2, isFund: false },
	UGX: { exponent: 0, isFund: false },
	USD: { exponent: 2, isFund: false },
	USN: { exponent: 2, isFund: true },
	UYI: { exponent: 0, isFund: true },
	UYU: { exponent: 2, isFund: false },
	UYW: { exponent: 4, isFund: true },
	UZS: { exponent: 2, isFund: false },
	VED: { exponent: 2, isFund: false },
	VES: { exponent: 2, isFund: false },
	VND: { exponent: 0, isFund: false },
	VUV: { exponent: 0, isFund: false },
	WST: { exponent: 2, isFund: false },
	XAD: { exponent: 2, isFund: true },
	XAF: { exponent: 0, isFund: false },
	XAG: { exponent: null, isFund: false },
	XAU: { exponent: null, isFund: false },
	XBA: { exponent: null, isFund: false },
	XBB: { exponent: null, isFund: false },
	XBC: { exponent: null, isFund: false },
	XBD: { exponent: null, isFund: false },
	XCD: { exponent: 2, isFund: false },
	XCG: { exponent: 2, isFund: false },
	XDR: { exponent: null, isFund: false },
	XOF: { exponent: 0, isFund: false },
	XPD: { exponent: null, isFund: false },
	XPF: { exponent: 0, isFund: false },
	XPT: { exponent: null, isFund: false },
	XSU: { exponent: null, isFund: false },
	XTS: { exponent: null, isFund: false },
	XUA: { exponent: null, isFund: false },
	XXX: { exponent: null, isFund: false },
	YER: { exponent: 2, isFund: false },
	ZAR: { exponent: 2, isFund: false },
	ZMW: { exponent: 2, isFund: false },
	ZWG: { exponent: 2, isFund: false }
};

export function isoMinorUnitExponent(currency: string): number {
  const code = String(currency).trim().toUpperCase();
  const meta = CURRENCY_META[code];
  if (!meta) throw new RangeError(`Unknown ISO 4217 currency code: ${code}`);
  if (meta.exponent === null) throw new RangeError(`ISO 4217 code ${code} has no minor-unit exponent`);
  return meta.exponent;
}

export function currencyExponent(currency: string): number {
  const code = String(currency).trim().toUpperCase();
  const meta = CURRENCY_META[code];
  if (!meta) throw new RangeError(`Unknown ISO 4217 currency code: ${code}`);
  if (meta.isFund) throw new RangeError(`ISO 4217 fund code ${code} is not enabled for payment settlement`);
  if (meta.exponent === null) throw new RangeError(`ISO 4217 code ${code} has no minor-unit exponent`);
  return meta.exponent;
}

function integerString(value: string | number): string {
  if (typeof value === "number" && !Number.isSafeInteger(value)) {
    throw new RangeError("Numeric minor-unit amount must be a safe integer; use a string for larger values.");
  }
  const raw = String(value).trim();
  if (!/^-?\\d+$/.test(raw)) throw new TypeError("Minor-unit amount must be an integer string.");
  return raw;
}

function stripLeadingZeros(value: string): string {
  return value.replace(/^0+(?=\\d)/, "");
}

/** Convert a provider's integer minor units to exact major-unit decimal text. */
export function minorUnitsToMajor(amount: string | number, currency: string): string {
  const exponent = currencyExponent(currency);
  const raw = integerString(amount);
  if (raw.startsWith("-")) throw new RangeError("Minor-unit amount must be non-negative.");
  const digits = stripLeadingZeros(raw);
  if (exponent === 0) return digits;
  const padded = digits.padStart(exponent + 1, "0");
  const whole = stripLeadingZeros(padded.slice(0, -exponent));
  const fraction = padded.slice(-exponent);
  return `${whole}.${fraction}`;
}

/** Validate major-unit text without rounding or binary floating-point conversion. */
export function normalizeMajorAmount(amount: string, currency: string): string {
  const exponent = currencyExponent(currency);
  if (typeof amount !== "string") throw new TypeError("Major-unit amounts must be supplied as decimal strings.");
  const raw = amount.trim();
  const match = /^(-?)(\\d+)(?:\\.(\\d+))?$/.exec(raw);
  if (!match) throw new TypeError("Major-unit amount must be a plain decimal string.");
  if (match[1] === "-") throw new RangeError("Major-unit amount must be non-negative.");
  const whole = stripLeadingZeros(match[2]);
  const fraction = match[3] ?? "";
  if (fraction.length > exponent) {
    throw new RangeError(`Amount exceeds the ${exponent}-decimal precision for ${currency.toUpperCase()}.`);
  }
  if (exponent === 0) return whole;
  return `${whole}.${fraction.padEnd(exponent, "0")}`;
}

/** Convert validated major-unit text to exact integer minor units. */
export function majorToMinorUnits(amount: string, currency: string): string {
  const exponent = currencyExponent(currency);
  const normalized = normalizeMajorAmount(amount, currency);
  const [whole, fraction = ""] = normalized.split(".");
  const digits = stripLeadingZeros(whole + fraction.padEnd(exponent, "0"));
  return digits;
}

const ACTUAL_CURRENCY_COUNT = Object.keys(CURRENCY_META).length;
if (ACTUAL_CURRENCY_COUNT !== ISO4217_ENTRY_COUNT) {
  throw new Error(
    `ISO 4217 snapshot count mismatch: expected ${ISO4217_ENTRY_COUNT}, found ${ACTUAL_CURRENCY_COUNT}`,
  );
}
