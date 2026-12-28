/** Exact, fail-closed normalization for PostFinance CAMT.054 amounts. */
import {
  currencyExponent,
  majorToMinorUnits,
  minorUnitsToMajor,
} from '../../../shared/src/utils/currency-exponents';

export type PostfinanceAmount = {
  currency: 'CHF';
  amountMajor: string;
  amountMinorUnits: string;
  currencyExponent: number;
  amountChf: number;
};

/**
 * PostFinance contributions are currently settled/recorded in CHF only.
 * Non-CHF source amounts require an independently verified FX settlement
 * record; they must never be copied into amount_chf.
 */
export function parsePostfinanceAmount(
  amountText: string,
  currencyCode: string,
): PostfinanceAmount {
  const currency = String(currencyCode).trim().toUpperCase();
  const exponent = currencyExponent(currency);
  const minorUnits = majorToMinorUnits(amountText, currency);
  const amountMajor = minorUnitsToMajor(minorUnits, currency);

  if (currency !== 'CHF') {
    throw new RangeError(
      `PostFinance currency ${currency} requires explicit FX settlement reconciliation; refusing to label it CHF.`,
    );
  }

  const minorNumber = Number(minorUnits);
  const amountChf = Number(amountMajor);
  if (!Number.isSafeInteger(minorNumber) || !Number.isFinite(amountChf)) {
    throw new RangeError('PostFinance amount exceeds the safe numeric projection range.');
  }

  return {
    currency: 'CHF',
    amountMajor,
    amountMinorUnits: minorUnits,
    currencyExponent: exponent,
    amountChf,
  };
}
