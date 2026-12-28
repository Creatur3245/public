import { CountryCode } from './country';

// ISO 4217 currency codes
export const CURRENCIES = [
	'AED', // United Arab Emirates
	'AFN', // Afghanistan
	'ALL', // Albania
	'AMD', // Armenia
	'ANG', // Netherlands Antilles
	'AOA', // Angola
	'ARS', // Argentina
	'AUD', // Australia
	'AWG', // Aruba
	'AZN', // Azerbaijan
	'BAM', // Bosnia and Herzegovina
	'BBD', // Barbados
	'BDT', // Bangladesh
	'BGN', // Bulgaria
	'BHD', // Bahrain
	'BIF', // Burundi
	'BMD', // Bermuda
	'BND', // Brunei
	'BOB', // Bolivia
	'BRL', // Brazil
	'BSD', // Bahamas
	'BTC', // Bitcoin
	'BTN', // Bhutan
	'BWP', // Botswana
	'BYN', // Belarus
	'BYR', // Belarus
	'BZD', // Belize
	'CAD', // Canada
	'CDF', // Congo
	'CHF', // Switzerland
	'CLF', // Chile
	'CLP', // Chile
	'CNY', // China
	'COP', // Colombia
	'CRC', // Costa Rica
	'CUC', // Cuba
	'CUP', // Cuba
	'CVE', // Cape Verde
	'CZK', // Czech Republic
	'DJF', // Djibouti
	'DKK', // Denmark
	'DOP', // Dominican Republic
	'DZD', // Algeria
	'EGP', // Egypt
	'ERN', // Eritrea
	'ETB', // Ethiopia
	'EUR', // Eurozone
	'FJD', // Fiji
	'FKP', // Falkland Islands
	'FOK', // Faroe Islands
	'GBP', // United Kingdom
	'GEL', // Georgia
	'GGP', // Guernsey
	'GHS', // Ghana
	'GIP', // Gibraltar
	'GMD', // Gambia
	'GNF', // Guinea
	'GTQ', // Guatemala
	'GYD', // Guyana
	'HKD', // Hong Kong
	'HNL', // Honduras
	'HRK', // Croatia
	'HTG', // Haiti
	'HUF', // Hungary
	'IDR', // Indonesia
	'ILS', // Israel
	'IMP', // Isle of Man
	'INR', // India
	'IQD', // Iraq
	'IRR', // Iran
	'ISK', // Iceland
	'JEP', // Jersey
	'JMD', // Jamaica
	'JOD', // Jordan
	'JPY', // Japan
	'KES', // Kenya
	'KGS', // Kyrgyzstan
	'KHR', // Cambodia
	'KID', // Kiribati
	'KMF', // Comoros
	'KPW', // North Korea
	'KRW', // South Korea
	'KWD', // Kuwait
	'KYD', // Cayman Islands
	'KZT', // Kazakhstan
	'LAK', // Laos
	'LBP', // Lebanon
	'LKR', // Sri Lanka
	'LRD', // Liberia
	'LSL', // Lesotho
	'LTL', // Lithuania
	'LYD', // Libya
	'LVL', // Latvia
	'MAD', // Morocco
	'MDL', // Moldova
	'MGA', // Madagascar
	'MKD', // North Macedonia
	'MMK', // Myanmar
	'MNT', // Mongolia
	'MOP', // Macau
	'MRO', // Mauritania
	'MUR', // Mauritius
	'MVR', // Maldives
	'MWK', // Malawi
	'MXN', // Mexico
	'MYR', // Malaysia
	'MZN', // Mozambique
	'NAD', // Namibia
	'NGN', // Nigeria
	'NIO', // Nicaragua
	'NOK', // Norway
	'NPR', // Nepal
	'NZD', // New Zealand
	'OMR', // Oman
	'PAB', // Panama
	'PEN', // Peru
	'PGK', // Papua New Guinea
	'PHP', // Philippines
	'PKR', // Pakistan
	'PLN', // Poland
	'PYG', // Paraguay
	'QAR', // Qatar
	'RON', // Romania
	'RSD', // Serbia
	'RUB', // Russia
	'RWF', // Rwanda
	'SAR', // Saudi Arabia
	'SBD', // Solomon Islands
	'SCR', // Seychelles
	'SDG', // Sudan
	'SEK', // Sweden
	'SGD', // Singapore
	'SHP', // Saint Helena
	'SLE', // Sierra Leone
	'SLL', // Sierra Leone
	'SOS', // Somalia
	'SRD', // Suriname
	'SSP', // South Sudan
	'STD', // Sao Tome and Principe
	'SVC', // El Salvador
	'SYP', // Syria
	'SZL', // Eswatini
	'THB', // Thailand
	'TJS', // Tajikistan
	'TMT', // Turkmenistan
	'TND', // Tunisia
	'TOP', // Tonga
	'TRY', // Turkey
	'TTD', // Trinidad and Tobago
	'TWD', // Taiwan
	'TZS', // Tanzania
	'UAH', // Ukraine
	'UGX', // Uganda
	'USD', // United States
	'UYU', // Uruguay
	'UZS', // Uzbekistan
	'VEF', // Venezuela
	'VES', // Venezuela
	'VND', // Vietnam
	'VUV', // Vanuatu
	'WST', // Samoa
	'XAF', // Central African CFA franc
	'XAU', // Gold
	'XAG', // Silver
	'XCD', // East Caribbean dollar
	'XDR', // Special Drawing Rights
	'XOF', // West African CFA franc
	'XPF', // CFP franc
	'YER', // Yemen
	'ZAR', // South Africa
	'ZMK', // Zambia
	'ZMW', // Zambia
	'ZWL', // Zimbabwe
	// Current ISO 4217 codes from the 2026-09-17 settlement exponent snapshot.
	'BOV',
	'CHE',
	'CHW',
	'COU',
	'MRU',
	'MXV',
	'STN',
	'USN',
	'UYI',
	'UYW',
	'VED',
	'XAD',
	'XBA',
	'XBB',
	'XBC',
	'XBD',
	'XCG',
	'XPD',
	'XPT',
	'XSU',
	'XTS',
	'XUA',
	'XXX',
	'ZWG',
] as const;
export type Currency = (typeof CURRENCIES)[number];

// UI default only. This is not an exchange rate or authorization to charge in USD.
export const FALLBACK_CURRENCY: Currency = 'USD';
const countryToCurrency = new Map<CountryCode, Currency>([
	['AD', 'EUR'],
	['AL', 'ALL'],
	['AM', 'AMD'],
	['AT', 'EUR'],
	['AZ', 'AZN'],
	['BA', 'BAM'],
	['BE', 'EUR'],
	['BG', 'EUR'], // Bulgaria adopted the euro in 2026.
	['BY', 'BYN'],
	['CH', 'CHF'],
	['CY', 'EUR'],
	['CZ', 'CZK'],
	['DE', 'EUR'],
	['DK', 'DKK'],
	['EE', 'EUR'],
	['ES', 'EUR'],
	['FI', 'EUR'],
	['FO', 'DKK'],
	['FR', 'EUR'],
	['GB', 'GBP'],
	['GE', 'GEL'],
	['GG', 'GBP'],
	['GI', 'GIP'],
	['GR', 'EUR'],
	['HR', 'EUR'],
	['HU', 'HUF'],
	['IE', 'EUR'],
	['IM', 'GBP'],
	['IS', 'ISK'],
	['IT', 'EUR'],
	['JE', 'GBP'],
	['KZ', 'KZT'],
	['LI', 'CHF'],
	['LT', 'EUR'],
	['LU', 'EUR'],
	['LV', 'EUR'],
	['MC', 'EUR'],
	['MD', 'MDL'],
	['ME', 'EUR'],
	['MK', 'MKD'],
	['MT', 'EUR'],
	['NL', 'EUR'],
	['NO', 'NOK'],
	['PL', 'PLN'],
	['PT', 'EUR'],
	['RO', 'RON'],
	['RS', 'RSD'],
	['RU', 'RUB'],
	['SE', 'SEK'],
	['SI', 'EUR'],
	['SK', 'EUR'],
	['SM', 'EUR'],
	['TR', 'TRY'],
	['UA', 'UAH'],
	['US', 'USD'],
	['VA', 'EUR'],
]);

export const bestGuessCurrency = (country: CountryCode | undefined): Currency => {
	// best guess mapping from two-letter country code to a supported currency
	if (!country) return FALLBACK_CURRENCY;
	const currency = countryToCurrency.get(country);
	return currency || FALLBACK_CURRENCY;
};

export const isValidCurrency = (currency: string | undefined): currency is Currency => {
	return CURRENCIES.includes(currency as Currency);
};
