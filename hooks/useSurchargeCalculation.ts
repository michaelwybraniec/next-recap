import { useMemo } from 'react';
import { calculateSurcharge } from '@/lib/surcharge/calculator';
import type { CountryCode, PaymentMethod, SurchargeResult } from '@/types/surcharge';

/**
 * Parameters for useSurchargeCalculation hook
 */
interface UseSurchargeCalculationParams {
  /** Base amount in EUR */
  amount: number | string;
  /** Payment method */
  paymentMethod: PaymentMethod | '';
  /** Country code */
  countryCode: CountryCode | '';
}

/**
 * Result from useSurchargeCalculation hook
 */
interface UseSurchargeCalculationResult {
  /** Surcharge calculation result */
  surcharge: SurchargeResult | null;
  /** Whether calculation is in progress (always false for synchronous calculation) */
  isLoading: boolean;
  /** Whether inputs are valid */
  isValid: boolean;
}

/**
 * Custom hook for real-time surcharge calculation
 * 
 * Calculates surcharge based on amount, payment method, and country code.
 * Uses useMemo for performance optimization to avoid unnecessary recalculations.
 * 
 * @param params - Calculation parameters
 * @returns Surcharge calculation result with loading state
 * 
 * @example
 * ```tsx
 * const { surcharge, isLoading, isValid } = useSurchargeCalculation({
 *   amount: 100,
 *   paymentMethod: 'credit_card',
 *   countryCode: 'US'
 * });
 * ```
 */
export function useSurchargeCalculation({
  amount,
  paymentMethod,
  countryCode,
}: UseSurchargeCalculationParams): UseSurchargeCalculationResult {
  // Calculate surcharge using useMemo for performance optimization
  const surcharge = useMemo(() => {
    // Validate inputs
    if (!amount || !paymentMethod || !countryCode) {
      return null;
    }

    const numericAmount = typeof amount === 'string' ? parseFloat(amount) : amount;

    // Check if amount is valid
    if (isNaN(numericAmount) || numericAmount <= 0) {
      return null;
    }

    // Calculate surcharge
    try {
      return calculateSurcharge(numericAmount, paymentMethod, countryCode);
    } catch (error) {
      console.error('Error calculating surcharge:', error);
      return null;
    }
  }, [amount, paymentMethod, countryCode]);

  // Determine if inputs are valid
  const isValid = useMemo(() => {
    if (!amount || !paymentMethod || !countryCode) {
      return false;
    }

    const numericAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
    return !isNaN(numericAmount) && numericAmount > 0;
  }, [amount, paymentMethod, countryCode]);

  return {
    surcharge,
    isLoading: false, // Synchronous calculation, no loading state needed
    isValid,
  };
}

