/**
 * TypeScript types and interfaces for surcharge calculation system
 */

/**
 * Payment method types supported by the surcharge calculator
 */
export type PaymentMethod =
  | 'credit_card'
  | 'debit_card'
  | 'paypal'
  | 'cash'
  | 'transfer';

/**
 * Country code type (ISO 3166-1 alpha-2 format)
 * Using string type for flexibility, can be narrowed to specific countries if needed
 */
export type CountryCode = string;

/**
 * Country rule interface defining surcharge allowance and legal notes
 * Based on EU PSD2 regulations and country-specific rules
 */
export interface CountryRule {
  /** Whether surcharge is allowed for this country */
  allowSurcharge: boolean;
  /** Legal note explaining surcharge rules for this country */
  legalNote: string;
}

/**
 * Surcharge calculation result interface
 */
export interface SurchargeResult {
  /** Calculated surcharge amount in EUR */
  amount: number;
  /** Human-readable label for the surcharge */
  label: string;
  /** Legal note explaining surcharge rules */
  legalNote: string;
  /** Whether surcharge was actually applied */
  applied: boolean;
}

