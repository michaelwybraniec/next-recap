/**
 * Surcharge calculator implementation
 * Calculates surcharges for different payment methods based on amount and country
 * 
 * Reference: docs/surcharge-eur.md lines 89-138
 */

import type { PaymentMethod, CountryCode, SurchargeResult } from '@/types/surcharge';
import { getCountryRule } from './country-rules';

/**
 * Calculates surcharge for a payment based on amount, payment method, and country
 * 
 * @param amountEUR - Payment amount in EUR
 * @param method - Payment method type
 * @param countryCode - ISO 3166-1 alpha-2 country code
 * @returns SurchargeResult with calculated surcharge amount, label, legal note, and applied flag
 * 
 * @example
 * ```typescript
 * // Credit card in EU (banned)
 * calculateSurcharge(100, 'credit_card', 'FR');
 * // Returns: { amount: 0, label: 'No surcharge (legal restriction)', ... }
 * 
 * // Credit card in US (allowed)
 * calculateSurcharge(100, 'credit_card', 'US');
 * // Returns: { amount: 2.50, label: 'Credit Card Fee (2.5%)', ... }
 * 
 * // PayPal (flat fee)
 * calculateSurcharge(100, 'paypal', 'DE');
 * // Returns: { amount: 0.35, label: 'PayPal Processing Fee (€0.35)', ... }
 * 
 * // Cash over threshold
 * calculateSurcharge(1500, 'cash', 'US');
 * // Returns: { amount: 5, label: 'Large Cash Fee (€5)', ... }
 * ```
 */
export function calculateSurcharge(
  amountEUR: number,
  method: PaymentMethod,
  countryCode: CountryCode
): SurchargeResult {
  // Get country rule to check if surcharge is allowed
  const { allowSurcharge, legalNote } = getCountryRule(countryCode);

  let surcharge = 0;
  let label = '';
  let applied = false;

  // Calculate surcharge based on payment method
  switch (method) {
    case 'credit_card':
      // EU ban applies to credit cards
      if (!allowSurcharge) {
        return {
          amount: 0,
          label: 'No surcharge (legal restriction)',
          legalNote,
          applied: false,
        };
      }
      surcharge = amountEUR * 0.025; // 2.5%
      label = 'Credit Card Fee (2.5%)';
      applied = true;
      break;

    case 'debit_card':
      // EU ban applies to debit cards
      if (!allowSurcharge) {
        return {
          amount: 0,
          label: 'No surcharge (legal restriction)',
          legalNote,
          applied: false,
        };
      }
      surcharge = amountEUR * 0.01; // 1%
      label = 'Debit Card Fee (1%)';
      applied = true;
      break;

    case 'paypal':
      surcharge = 0.35; // Flat €0.35
      label = 'PayPal Processing Fee (€0.35)';
      applied = true;
      break;

    case 'cash':
      // Only apply surcharge for amounts over €1000
      if (amountEUR > 1000) {
        surcharge = 5; // Flat €5
        label = 'Large Cash Fee (€5)';
        applied = true;
      } else {
        surcharge = 0;
        label = 'No Surcharge (Cash)';
        applied = false;
      }
      break;

    case 'transfer':
      surcharge = 0;
      label = 'No Surcharge (SEPA Transfer)';
      applied = false;
      break;

    default:
      // TypeScript should catch this, but handle unknown methods gracefully
      surcharge = 0;
      label = 'Unknown method – no surcharge';
      applied = false;
  }

  // Round to 2 decimal places and return result
  return {
    amount: parseFloat(surcharge.toFixed(2)),
    label,
    legalNote,
    applied,
  };
}

