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
	AED: { exponent: 2, isFund: False },
	AFN: { exponent: 2, isFund: False },
	ALL: { exponent: 2, isFund: False },
	AMD: { exponent: 2, isFund: False },
	AOA: { exponent: 2, isFund: False },
	ARS: { exponent: 2, isFund: False },
	AUD: { exponent: 2, isFund: False },
	AWG: { exponent: 2, isFund: False },
	AZN: { exponent: 2, isFund: False },
	BAM: { exponent: 2, isFund: False },
	BBD: { exponent: 2, isFund: False },
	BDT: { exponent: 2, isFund: False },
	BHD: { exponent: 3, isFund: False },
	BIF: { exponent: 0, isFund: False },
	BMD: { exponent: 2, isFund: False },
	BND: { exponent: 2, isFund: False },
	BOB: { exponent: 2, isFund: False },
	BOV: { exponent: 2, isFund: True },
	BRL: { exponent: 2, isFund: False },
	BSD: { exponent: 2, isFund: False },
	BTN: { exponent: 2, isFund: False },
	BWP: { exponent: 2, isFund: False },
	BYN: { exponent: 2, isFund: False },
	BZD: { exponent: 2, isFund: False },
	CAD: { exponent: 2, isFund: False },
	CDF: { exponent: 2, isFund: False },
	CHE: { exponent: 2, isFund: True },
	CHF: { exponent: 2, isFund: False },
	CHW: { exponent: 2, isFund: True },
	CLF: { exponent: 4, isFund: True },
	CLP: { exponent: 0, isFund: False },
	CNY: { exponent: 2, isFund: False },
	COP: { exponent: 2, isFund: False },
	COU: { exponent: 2, isFund: True },
	CRC: { exponent: 2, isFund: False },
	CUP: { exponent: 2, isFund: False },
	CVE: { exponent: 2, isFund: False },
	CZK: { exponent: 2, isFund: False },
	DJF: { exponent: 0, isFund: False },
	DKK: { exponent: 2, isFund: False },
	DOP: { exponent: 2, isFund: False },
	DZD: { exponent: 2, isFund: False },
	EGP: { exponent: 2, isFund: False },
	ERN: { exponent: 2, isFund: False },
	ETB: { exponent: 2, isFund: False },
	EUR: { exponent: 2, isFund: False },
	FJD: { exponent: 2, isFund: False },
	FKP: { exponent: 2, isFund: False },
	GBP: { exponent: 2, isFund: False },
	GEL: { exponent: 2, isFund: False },
	GHS: { exponent: 2, isFund: False },
	GIP: { exponent: 2, isFund: False },
	GMD: { exponent: 2, isFund: False },
	GNF: { exponent: 0, isFund: False },
	GTQ: { exponent: 2, isFund: False },
	GYD: { exponent: 2, isFund: False },
	HKD: { exponent: 2, isFund: False },
	HNL: { exponent: 2, isFund: False },
	HTG: { exponent: 2, isFund: False },
	HUF: { exponent: 2, isFund: False },
	IDR: { exponent: 2, isFund: False },
	ILS: { exponent: 2, isFund: False },
	INR: { exponent: 2, isFund: False },
	IQD: { exponent: 3, isFund: False },
	IRR: { exponent: 2, isFund: False },
	ISK: { exponent: 0, isFund: False },
	JMD: { exponent: 2, isFund: False },
	JOD: { exponent: 3, isFund: False },
	JPY: { exponent: 0, isFund: False },
	KES: { exponent: 2, isFund: False },
	KGS: { exponent: 2, isFund: False },
	KHR: { exponent: 2, isFund: False },
	KMF: { exponent: 0, isFund: False },
	KPW: { exponent: 2, isFund: False },
	KRW: { exponent: 0, isFund: False },
	KWD: { exponent: 3, isFund: False },
	KYD: { exponent: 2, isFund: False },
	KZT: { exponent: 2, isFund: False },
	LAK: { exponent: 2, isFund: False },
	LBP: { exponent: 2, isFund: False },
	LKR: { exponent: 2, isFund: False },
	LRD: { exponent: 2, isFund: False },
	LSL: { exponent: 2, isFund: False },
	LYD: { exponent: 3, isFund: False },
	MAD: { exponent: 2, isFund: False },
	MDL: { exponent: 2, isFund: False },
	MGA: { exponent: 2, isFund: False },
	MKD: { exponent: 2, isFund: False },
	MMK: { exponent: 2, isFund: False },
	MNT: { exponent: 2, isFund: False },
	MOP: { exponent: 2, isFund: False },
	MRU: { exponent: 2, isFund: False },
	MUR: { exponent: 2, isFund: False },
	MVR: { exponent: 2, isFund: False },
	MWK: { exponent: 2, isFund: False },
	MXN: { exponent: 2, isFund: False },
	MXV: { exponent: 2, isFund: True },
	MYR: { exponent: 2, isFund: False },
	MZN: { exponent: 2, isFund: False },
	NAD: { exponent: 2, isFund: False },
	NGN: { exponent: 2, isFund: False },
	NIO: { exponent: 2, isFund: False },
	NOK: { exponent: 2, isFund: False },
	NPR: { exponent: 2, isFund: False },
	NZD: { exponent: 2, isFund: False },
	OMR: { exponent: 3, isFund: False },
	PAB: { exponent: 2, isFund: False },
	PEN: { exponent: 2, isFund: False },
	PGK: { exponent: 2, isFund: False },
	PHP: { exponent: 2, isFund: False },
	PKR: { exponent: 2, isFund: False },
	PLN: { exponent: 2, isFund: False },
	PYG: { exponent: 0, isFund: False },
	QAR: { exponent: 2, isFund: False },
	RON: { exponent: 2, isFund: False },
	RSD: { exponent: 2, isFund: False },
	RUB: { exponent: 2, isFund: False },
	RWF: { exponent: 0, isFund: False },
	SAR: { exponent: 2, isFund: False },
	SBD: { exponent: 2, isFund: False },
	SCR: { exponent: 2, isFund: False },
	SDG: { exponent: 2, isFund: False },
	SEK: { exponent: 2, isFund: False },
	SGD: { exponent: 2, isFund: False },
	SHP: { exponent: 2, isFund: False },
	SLE: { exponent: 2, isFund: False },
	SOS: { exponent: 2, isFund: False },
	SRD: { exponent: 2, isFund: False },
	SSP: { exponent: 2, isFund: False },
	STN: { exponent: 2, isFund: False },
	SVC: { exponent: 2, isFund: False },
	SYP: { exponent: 2, isFund: False },
	SZL: { exponent: 2, isFund: False },
	THB: { exponent: 2, isFund: False },
	TJS: { exponent: 2, isFund: False },
	TMT: { exponent: 2, isFund: False },
	TND: { exponent: 3, isFund: False },
	TOP: { exponent: 2, isFund: False },
	TRY: { exponent: 2, isFund: False },
	TTD: { exponent: 2, isFund: False },
	TWD: { exponent: 2, isFund: False },
	TZS: { exponent: 2, isFund: False },
	UAH: { exponent: 2, isFund: False },
	UGX: { exponent: 0, isFund: False },
	USD: { exponent: 2, isFund: False },
	USN: { exponent: 2, isFund: True },
	UYI: { exponent: 0, isFund: True },
	UYU: { exponent: 2, isFund: False },
	UYW: { exponent: 4, isFund: True },
	UZS: { exponent: 2, isFund: False },
	VED: { exponent: 2, isFund: False },
	VES: { exponent: 2, isFund: False },
	VND: { exponent: 0, isFund: False },
	VUV: { exponent: 0, isFund: False },
	WST: { exponent: 2, isFund: False },
	XAD: { exponent: 2, isFund: True },
	XAF: { exponent: 0, isFund: False },
	XAG: { exponent: null, isFund: False },
	XAU: { exponent: null, isFund: False },
	XBA: { exponent: null, isFund: False },
	XBB: { exponent: null, isFund: False },
	XBC: { exponent: null, isFund: False },
	XBD: { exponent: null, isFund: False },
	XCD: { exponent: 2, isFund: False },
	XCG: { exponent: 2, isFund: False },
	XDR: { exponent: null, isFund: False },
	XOF: { exponent: 0, isFund: False },
	XPD: { exponent: null, isFund: False },
	XPF: { exponent: 0, isFund: False },
	XPT: { exponent: null, isFund: False },
	XSU: { exponent: null, isFund: False },
	XTS: { exponent: null, isFund: False },
	XUA: { exponent: null, isFund: False },
	XXX: { exponent: null, isFund: False },
	YER: { exponent: 2, isFund: False },
	ZAR: { exponent: 2, isFund: False },
	ZMW: { exponent: 2, isFund: False },
	ZWG: { exponent: 2, isFund: False }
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

function integerString(value: string | number | bigint): string {
  if (typeof value === "number" && !Number.isSafeInteger(value)) {
    throw new RangeError("Numeric minor-unit amount must be a safe integer; use a string for larger values.");
  }
  const raw = String(value).trim();
  if (!/^-?\d+$/.test(raw)) throw new TypeError("Minor-unit amount must be an integer string.");
  return raw;
}

/** Convert a provider's integer minor units to exact major-unit decimal text. */
export function minorUnitsToMajor(amount: string | number | bigint, currency: string): string {
  const exponent = currencyExponent(currency);
  const raw = integerString(amount);
  const minor = BigInt(raw);
  const sign = minor < 0n ? "-" : "";
  const absolute = minor < 0n ? -minor : minor;
  if (exponent === 0) return sign + absolute.toString();
  const divisor = 10n ** BigInt(exponent);
  const whole = absolute / divisor;
  const fraction = (absolute % divisor).toString().padStart(exponent, "0");
  return `${sign}${whole.toString()}.${fraction}`;
}

/** Validate major-unit text without rounding or binary floating-point conversion. */
export function normalizeMajorAmount(amount: string, currency: string): string {
  const exponent = currencyExponent(currency);
  if (typeof amount !== "string") throw new TypeError("Major-unit amounts must be supplied as decimal strings.");
  const raw = amount.trim();
  const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec(raw);
  if (!match) throw new TypeError("Major-unit amount must be a plain decimal string.");
  const fraction = match[3] ?? "";
  if (fraction.length > exponent) {
    throw new RangeError(`Amount exceeds the ${exponent}-decimal precision for ${currency.toUpperCase()}.`);
  }
  if (exponent === 0) return `${match[1]}${match[2]}`;
  return `${match[1]}${match[2]}.${fraction.padEnd(exponent, "0")}`;
}

/** Convert validated major-unit text to exact integer minor units. */
export function majorToMinorUnits(amount: string, currency: string): string {
  const exponent = currencyExponent(currency);
  const normalized = normalizeMajorAmount(amount, currency);
  const negative = normalized.startsWith("-");
  const unsigned = negative ? normalized.slice(1) : normalized;
  const [whole, fraction = ""] = unsigned.split(".");
  const digits = whole + fraction.padEnd(exponent, "0");
  const minor = BigInt(digits || "0");
  return (negative ? -minor : minor).toString();
}
