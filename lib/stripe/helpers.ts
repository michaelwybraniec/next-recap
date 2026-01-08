/**
 * Stripe helper functions for surcharge integration
 * 
 * Provides utilities for extracting and working with surcharge data
 * from Stripe payment intents
 */

import type Stripe from 'stripe';
import type { PaymentMethod, CountryCode, SurchargeResult } from '@/types/surcharge';

/**
 * Extracts surcharge information from Stripe payment intent metadata
 * 
 * @param paymentIntent - Stripe payment intent
 * @returns Surcharge information or null if not found
 */
export function getSurchargeFromPaymentIntent(
  paymentIntent: Stripe.PaymentIntent
): {
  baseAmount: number;
  surchargeAmount: number;
  paymentMethod: PaymentMethod;
  countryCode: CountryCode;
  surchargeResult: SurchargeResult;
} | null {
  const metadata = paymentIntent.metadata;

  if (!metadata.baseAmount || !metadata.surchargeAmount || !metadata.paymentMethod || !metadata.countryCode) {
    return null;
  }

  return {
    baseAmount: parseFloat(metadata.baseAmount),
    surchargeAmount: parseFloat(metadata.surchargeAmount),
    paymentMethod: metadata.paymentMethod as PaymentMethod,
    countryCode: metadata.countryCode as CountryCode,
    surchargeResult: {
      amount: parseFloat(metadata.surchargeAmount),
      label: metadata.surchargeLabel || '',
      legalNote: metadata.legalNote || '',
      applied: metadata.surchargeApplied === 'true',
    },
  };
}

/**
 * Gets the total amount including surcharge from payment intent
 * 
 * @param paymentIntent - Stripe payment intent
 * @returns Total amount in EUR (converted from cents)
 */
export function getTotalAmountWithSurcharge(paymentIntent: Stripe.PaymentIntent): number {
  return paymentIntent.amount / 100; // Convert from cents to EUR
}

/**
 * Gets the base amount (before surcharge) from payment intent metadata
 * 
 * @param paymentIntent - Stripe payment intent
 * @returns Base amount in EUR or null if not found
 */
export function getBaseAmount(paymentIntent: Stripe.PaymentIntent): number | null {
  const metadata = paymentIntent.metadata;
  if (!metadata.baseAmount) {
    return null;
  }
  return parseFloat(metadata.baseAmount);
}

/**
 * Gets the surcharge amount from payment intent metadata
 * 
 * @param paymentIntent - Stripe payment intent
 * @returns Surcharge amount in EUR or null if not found
 */
export function getSurchargeAmount(paymentIntent: Stripe.PaymentIntent): number | null {
  const metadata = paymentIntent.metadata;
  if (!metadata.surchargeAmount) {
    return null;
  }
  return parseFloat(metadata.surchargeAmount);
}

