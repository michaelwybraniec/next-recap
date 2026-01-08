/**
 * Hierarchical data structure for surcharge rules
 * 
 * Provides efficient O(1) lookup for country → payment method → fee configuration
 * 
 * Time Complexity:
 * - Lookup: O(1) - Two-level Map lookup
 * - Insert: O(1) - Map insertion
 * - Iteration: O(n*m) where n = countries, m = payment methods per country
 * 
 * Space Complexity:
 * - O(n*m) where n = number of countries, m = number of payment methods
 * - Each country has a Map of payment methods
 * - Each payment method maps to a fee configuration
 * 
 * Design Decision:
 * - Using nested Map structure for optimal lookup performance
 * - Alternative (object-based tree) would have same O(1) lookup but less type safety
 * - Map provides better iteration and key management
 */

import type { CountryCode, PaymentMethod } from '@/types/surcharge';
import type { PaymentMethodConfig } from './config';
import { PAYMENT_METHOD_CONFIG } from './config';

/**
 * Fee configuration for a specific country-payment method combination
 */
export interface FeeConfig extends PaymentMethodConfig {
  /** Whether this fee is allowed in this country */
  allowed: boolean;
  /** Country-specific legal note */
  legalNote?: string;
}

/**
 * Hierarchical structure: Country → Payment Method → Fee Config
 * 
 * Provides O(1) lookup time complexity:
 * - First level: countryCode lookup in outer Map
 * - Second level: paymentMethod lookup in inner Map
 * 
 * Example usage:
 * ```typescript
 * const feeConfig = rulesHierarchy.get('US')?.get('credit_card');
 * // Returns FeeConfig for credit card in US
 * ```
 */
export type SurchargeRulesHierarchy = Map<CountryCode, Map<PaymentMethod, FeeConfig>>;

/**
 * Creates a hierarchical rules structure from payment method config
 * 
 * This function builds a two-level Map structure:
 * - Outer Map: keyed by country code
 * - Inner Map: keyed by payment method
 * 
 * @param countries - Array of country codes to include
 * @param getCountryRule - Function to get country-specific rules
 * @returns Hierarchical rules structure
 */
export function createRulesHierarchy(
  countries: CountryCode[],
  getCountryRule: (country: CountryCode) => { allowSurcharge: boolean; legalNote: string }
): SurchargeRulesHierarchy {
  const hierarchy: SurchargeRulesHierarchy = new Map();

  for (const countryCode of countries) {
    const countryRule = getCountryRule(countryCode);
    const paymentMethodMap: Map<PaymentMethod, FeeConfig> = new Map();

    // Create fee config for each payment method
    for (const [method, config] of Object.entries(PAYMENT_METHOD_CONFIG) as Array<
      [PaymentMethod, PaymentMethodConfig]
    >) {
      // Credit and debit cards are banned in EU countries
      const isCardMethod = method === 'credit_card' || method === 'debit_card';
      const allowed = isCardMethod ? countryRule.allowSurcharge : true;

      paymentMethodMap.set(method, {
        ...config,
        allowed,
        legalNote: !allowed ? countryRule.legalNote : undefined,
      });
    }

    hierarchy.set(countryCode, paymentMethodMap);
  }

  return hierarchy;
}

/**
 * Gets fee configuration for a specific country and payment method
 * 
 * Time Complexity: O(1) - Two Map lookups
 * 
 * @param hierarchy - Rules hierarchy structure
 * @param countryCode - Country code
 * @param paymentMethod - Payment method
 * @returns Fee configuration or undefined if not found
 */
export function getFeeConfig(
  hierarchy: SurchargeRulesHierarchy,
  countryCode: CountryCode,
  paymentMethod: PaymentMethod
): FeeConfig | undefined {
  return hierarchy.get(countryCode)?.get(paymentMethod);
}

/**
 * Iterates over all rules in the hierarchy
 * 
 * Time Complexity: O(n*m) where n = countries, m = payment methods
 * 
 * @param hierarchy - Rules hierarchy structure
 * @param callback - Callback function called for each country-method combination
 */
export function iterateRules(
  hierarchy: SurchargeRulesHierarchy,
  callback: (countryCode: CountryCode, paymentMethod: PaymentMethod, config: FeeConfig) => void
): void {
  for (const [countryCode, paymentMethodMap] of hierarchy.entries()) {
    for (const [paymentMethod, config] of paymentMethodMap.entries()) {
      callback(countryCode, paymentMethod, config);
    }
  }
}

