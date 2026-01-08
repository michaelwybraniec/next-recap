/**
 * Configuration constants for surcharge calculation
 * Centralized configuration for payment methods and country rules
 */

import type { PaymentMethod } from '@/types/surcharge';
import { EU_COUNTRIES } from './country-rules';

/**
 * Payment method fee configuration
 * Defines fee structure for each payment method type
 */
export interface PaymentMethodConfig {
  /** Fee calculation type */
  type: 'percentage' | 'flat' | 'conditional' | 'none';
  /** Percentage rate (for percentage type) */
  rate?: number;
  /** Flat fee amount (for flat/conditional types) */
  amount?: number;
  /** Threshold amount for conditional fees (for conditional type) */
  threshold?: number;
  /** Human-readable label for the fee */
  label: string;
}

/**
 * Payment method configuration map
 * Provides O(1) lookup for payment method configurations
 */
export const PAYMENT_METHOD_CONFIG: Record<PaymentMethod, PaymentMethodConfig> = {
  credit_card: {
    type: 'percentage',
    rate: 0.025,
    label: 'Credit Card Fee (2.5%)',
  },
  debit_card: {
    type: 'percentage',
    rate: 0.01,
    label: 'Debit Card Fee (1%)',
  },
  paypal: {
    type: 'flat',
    amount: 0.35,
    label: 'PayPal Processing Fee (€0.35)',
  },
  cash: {
    type: 'conditional',
    threshold: 1000,
    amount: 5,
    label: 'Large Cash Fee (€5)',
  },
  transfer: {
    type: 'none',
    label: 'No Surcharge (SEPA Transfer)',
  },
} as const;

/**
 * Re-export EU_COUNTRIES for convenience
 * Can be imported from either country-rules.ts or config.ts
 */
export { EU_COUNTRIES };

