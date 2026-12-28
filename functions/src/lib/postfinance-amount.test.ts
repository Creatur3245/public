import { parsePostfinanceAmount } from './postfinance-amount';

describe('PostFinance CAMT.054 amount normalization', () => {
  test('preserves exact CHF minor units and exponent', () => {
    expect(parsePostfinanceAmount('12.34', 'CHF')).toEqual({
      currency: 'CHF',
      amountMajor: '12.34',
      amountMinorUnits: '1234',
      currencyExponent: 2,
      amountChf: 12.34,
    });
  });

  test('rejects excess precision instead of rounding', () => {
    expect(() => parsePostfinanceAmount('12.345', 'CHF')).toThrow(/precision/);
  });

  test('rejects non-CHF without an explicit FX settlement record', () => {
    expect(() => parsePostfinanceAmount('12.34', 'EUR')).toThrow(/explicit FX settlement/);
  });

  test('rejects unknown, non-settlement and negative currency values', () => {
    expect(() => parsePostfinanceAmount('1.00', 'ZZZ')).toThrow(/Unknown ISO 4217/);
    expect(() => parsePostfinanceAmount('1.00', 'XAU')).toThrow(/no minor-unit exponent/);
    expect(() => parsePostfinanceAmount('-1.00', 'CHF')).toThrow(/non-negative/);
  });
});
