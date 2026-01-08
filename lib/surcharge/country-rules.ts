/**
 * Country rules for surcharge calculation
 * Implements EU PSD2 regulations for payment surcharges
 * 
 * Reference: docs/surcharge-eur.md
 */

import type { CountryCode, CountryRule } from '@/types/surcharge';

/**
 * EU countries where surcharges are banned for consumer cards under PSD2
 * These countries: FR, DE, ES, IT, NL, BE, FI, PT
 */
export const EU_COUNTRIES: readonly CountryCode[] = [
  'FR', // France
  'DE', // Germany
  'ES', // Spain
  'IT', // Italy
  'NL', // Netherlands
  'BE', // Belgium
  'FI', // Finland
  'PT', // Portugal
] as const;

/**
 * Determines surcharge rules for a given country code
 * 
 * @param countryCode - ISO 3166-1 alpha-2 country code
 * @returns CountryRule object with allowSurcharge flag and legal note
 * 
 * @example
 * ```typescript
 * const rule = getCountryRule('FR');
 * // Returns: { allowSurcharge: false, legalNote: 'Surcharge banned under EU PSD2 for consumer cards' }
 * 
 * const rule = getCountryRule('US');
 * // Returns: { allowSurcharge: true, legalNote: 'Surcharge allowed – show transparently' }
 * ```
 */
export function getCountryRule(countryCode: CountryCode): CountryRule {
  // Check if country is in EU_COUNTRIES array
  const isEUCountry = EU_COUNTRIES.includes(countryCode as typeof EU_COUNTRIES[number]);

  if (isEUCountry) {
    return {
      allowSurcharge: false,
      legalNote: 'Surcharge banned under EU PSD2 for consumer cards',
    };
  }

  // For non-EU countries or invalid codes, allow surcharge with transparency note
  // Invalid codes are handled gracefully by allowing surcharge (safer default)
  return {
    allowSurcharge: true,
    legalNote: 'Surcharge allowed – show transparently',
  };
}

