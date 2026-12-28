import {
  ISO4217_ENTRY_COUNT,
  currencyExponent,
  isoMinorUnitExponent,
  majorToMinorUnits,
  minorUnitsToMajor,
  normalizeMajorAmount,
} from "./currency-exponents";

describe("ISO 4217 currency exponent policy", () => {
  test("uses the pinned complete currency-code snapshot", () => {
    expect(ISO4217_ENTRY_COUNT).toBe(178);
  });

  test.each([
    ["JPY", 0],
    ["CLP", 0],
    ["USD", 2],
    ["CHF", 2],
    ["MGA", 2],
    ["BHD", 3],
    ["KWD", 3],
  ])("returns the minor-unit exponent for %s", (currency, exponent) => {
    expect(currencyExponent(currency)).toBe(exponent);
  });

  test("converts zero-decimal currencies without dividing by 100", () => {
    expect(minorUnitsToMajor("900", "JPY")).toBe("900");
    expect(majorToMinorUnits("900", "JPY")).toBe("900");
  });

  test("converts two-decimal currencies exactly", () => {
    expect(minorUnitsToMajor("90000", "USD")).toBe("900.00");
    expect(minorUnitsToMajor("81868", "CHF")).toBe("818.68");
    expect(majorToMinorUnits("12.34", "USD")).toBe("1234");
    expect(normalizeMajorAmount("1.2", "USD")).toBe("1.20");
  });

  test("converts three-decimal currencies exactly", () => {
    expect(minorUnitsToMajor("1234", "BHD")).toBe("1.234");
    expect(majorToMinorUnits("1.234", "BHD")).toBe("1234");
  });

  test("supports ISO four-decimal metadata but rejects fund codes for settlement", () => {
    expect(isoMinorUnitExponent("CLF")).toBe(4);
    expect(() => currencyExponent("CLF")).toThrow(/fund code/);
    expect(() => currencyExponent("BOV")).toThrow(/fund code/);
  });

  test("fails closed for unknown and no-minor-unit codes", () => {
    expect(() => currencyExponent("ZZZ")).toThrow(/Unknown ISO 4217/);
    expect(() => currencyExponent("XAU")).toThrow(/no minor-unit exponent/);
  });

  test("rejects precision loss and floating-point major-unit inputs", () => {
    expect(() => normalizeMajorAmount("1.234", "USD")).toThrow(/exceeds/);
    expect(() => normalizeMajorAmount("1.20", "JPY")).toThrow(/exceeds/);
    expect(() => normalizeMajorAmount(1.2 as unknown as string, "USD")).toThrow(/decimal strings/);
  });

  test("rejects negative major and minor amounts", () => {
    expect(() => normalizeMajorAmount("-1.00", "USD")).toThrow(/non-negative/);
    expect(() => minorUnitsToMajor("-1", "JPY")).toThrow(/non-negative/);
    expect(() => majorToMinorUnits("-0.01", "USD")).toThrow(/non-negative/);
  });

  test("normalizes leading zeros without rounding", () => {
    expect(normalizeMajorAmount("00012.3", "USD")).toBe("12.30");
    expect(minorUnitsToMajor("0001234", "USD")).toBe("12.34");
    expect(majorToMinorUnits("00012.34", "USD")).toBe("1234");
  });

  test("rejects non-integer minor units and unsafe numeric amounts", () => {
    expect(() => minorUnitsToMajor("1.5", "USD")).toThrow(/integer/);
    expect(() => minorUnitsToMajor(Number.MAX_SAFE_INTEGER + 1, "USD")).toThrow(/safe integer/);
  });
});
