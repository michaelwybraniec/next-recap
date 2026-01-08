/**
 * Stripe error handling utilities
 * 
 * Provides comprehensive error handling for Stripe API calls
 * with user-friendly error messages and secure logging
 */

import Stripe from 'stripe';

/**
 * User-friendly error messages for different Stripe error types
 */
export interface StripeErrorResponse {
  message: string;
  code?: string;
  type?: string;
  statusCode: number;
}

/**
 * Handles Stripe errors and returns user-friendly messages
 * 
 * @param error - The error from Stripe API
 * @returns User-friendly error response
 */
export function handleStripeError(error: unknown): StripeErrorResponse {
  // Check if it's a Stripe error
  if (error instanceof Stripe.errors.StripeError) {
    // Log error securely (without sensitive information)
    logStripeError(error);

    // Handle specific Stripe error types
    if (error instanceof Stripe.errors.StripeCardError) {
      return {
        message: getCardErrorMessage(error.code),
        code: error.code || undefined,
        type: 'card_error',
        statusCode: 402, // Payment required
      };
    }

    if (error instanceof Stripe.errors.StripeRateLimitError) {
      return {
        message: 'Too many requests. Please try again in a moment.',
        code: error.code || undefined,
        type: 'rate_limit_error',
        statusCode: 429,
      };
    }

    if (error instanceof Stripe.errors.StripeInvalidRequestError) {
      return {
        message: 'Invalid request. Please check your payment information.',
        code: error.code || undefined,
        type: 'invalid_request_error',
        statusCode: 400,
      };
    }

    if (error instanceof Stripe.errors.StripeAPIError) {
      return {
        message: 'Payment service temporarily unavailable. Please try again later.',
        code: error.code || undefined,
        type: 'api_error',
        statusCode: 500,
      };
    }

    if (error instanceof Stripe.errors.StripeConnectionError) {
      return {
        message: 'Network error. Please check your connection and try again.',
        code: error.code || undefined,
        type: 'connection_error',
        statusCode: 503,
      };
    }

    if (error instanceof Stripe.errors.StripeAuthenticationError) {
      return {
        message: 'Authentication error. Please contact support.',
        code: error.code || undefined,
        type: 'authentication_error',
        statusCode: 401,
      };
    }

    // Generic Stripe error
    return {
      message: error.message || 'An error occurred processing your payment.',
      code: error.code || undefined,
      type: error.type || 'stripe_error',
      statusCode: 500,
    };
  }

  // Handle non-Stripe errors
  if (error instanceof Error) {
    console.error('Non-Stripe error:', error.message);
    return {
      message: 'An unexpected error occurred. Please try again.',
      statusCode: 500,
    };
  }

  // Unknown error type
  console.error('Unknown error type:', error);
  return {
    message: 'An unexpected error occurred. Please try again.',
    statusCode: 500,
  };
}

/**
 * Gets user-friendly error message for card errors
 * 
 * @param code - Stripe card error code
 * @returns User-friendly error message
 */
function getCardErrorMessage(code: string | undefined): string {
  if (!code) {
    return 'Your card was declined. Please try a different payment method.';
  }

  const errorMessages: Record<string, string> = {
    card_declined: 'Your card was declined. Please try a different payment method.',
    expired_card: 'Your card has expired. Please use a different card.',
    incorrect_cvc: 'Your card\'s security code is incorrect. Please check and try again.',
    incorrect_number: 'Your card number is incorrect. Please check and try again.',
    insufficient_funds: 'Your card has insufficient funds. Please try a different payment method.',
    invalid_cvc: 'Your card\'s security code is invalid. Please check and try again.',
    invalid_expiry_month: 'Your card\'s expiration month is invalid. Please check and try again.',
    invalid_expiry_year: 'Your card\'s expiration year is invalid. Please check and try again.',
    invalid_number: 'Your card number is invalid. Please check and try again.',
    processing_error: 'An error occurred while processing your card. Please try again.',
    generic_decline: 'Your card was declined. Please try a different payment method.',
  };

  return errorMessages[code] || 'Your card was declined. Please try a different payment method.';
}

/**
 * Logs Stripe errors securely without exposing sensitive information
 * 
 * @param error - Stripe error to log
 */
function logStripeError(error: Stripe.errors.StripeError): void {
  // Log only safe information (no API keys, no full request/response)
  const logData = {
    type: error.type,
    code: error.code,
    message: error.message,
    statusCode: error.statusCode,
    // Do NOT log: error.headers, error.requestId (may contain sensitive info)
    timestamp: new Date().toISOString(),
  };

  console.error('Stripe API Error:', JSON.stringify(logData, null, 2));

  // In production, you might want to send this to an error tracking service
  // (e.g., Sentry, LogRocket) but ensure no sensitive data is included
}

/**
 * Checks if an error is a Stripe error
 * 
 * @param error - Error to check
 * @returns True if error is a Stripe error
 */
export function isStripeError(error: unknown): error is Stripe.errors.StripeError {
  return error instanceof Stripe.errors.StripeError;
}

