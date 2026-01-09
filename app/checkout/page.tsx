'use client';

import { useState } from 'react';
import FeeBreakdown from '@/components/FeeBreakdown';
import CountrySelector from '@/components/CountrySelector';
import PaymentMethodSelector from '@/components/PaymentMethodSelector';
import { useSurchargeCalculation } from '@/hooks/useSurchargeCalculation';
import type { CountryCode, PaymentMethod } from '@/types/surcharge';

/**
 * Checkout page component
 * 
 * Clean, modern checkout page with transparent fee breakdown
 * Demonstrates React and Next.js best practices
 */
export default function CheckoutPage() {
  const [amount, setAmount] = useState<string>('');
  const [country, setCountry] = useState<CountryCode | ''>('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | ''>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
  };

  const handleCountryChange = (countryCode: CountryCode) => {
    setCountry(countryCode);
  };

  const handlePaymentMethodChange = (method: PaymentMethod) => {
    setPaymentMethod(method);
  };

  // Calculate surcharge in real-time using custom hook
  const { surcharge } = useSurchargeCalculation({
    amount,
    paymentMethod,
    countryCode: country,
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      // Payment processing will be implemented in later tasks
      // For now, simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('Payment submitted:', { amount, country, paymentMethod, surcharge });
      // In real implementation, this would call the Stripe API
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred processing your payment');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <p className="mt-2 text-sm text-gray-600">
            Complete your payment securely
          </p>
        </div>

        {/* Checkout Form */}
        <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-lg p-6 sm:p-8">
          {/* Amount Input */}
          <div className="mb-6">
            <label
              htmlFor="amount"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Amount (EUR)
            </label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={amount}
              onChange={handleAmountChange}
              min="0"
              step="0.01"
              placeholder="0.00"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
            />
          </div>

          {/* Country Selector */}
          <div className="mb-6">
            <CountrySelector
              value={country}
              onChange={handleCountryChange}
              label="Country"
              required
            />
          </div>

          {/* Payment Method Selector */}
          <div className="mb-6">
            <PaymentMethodSelector
              value={paymentMethod}
              onChange={handlePaymentMethodChange}
              label="Payment Method"
              required
            />
          </div>

          {/* Fee Breakdown Section */}
          <div className="mb-6">
            <FeeBreakdown
              baseAmount={parseFloat(amount) || 0}
              surcharge={surcharge}
              currency="EUR"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-red-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Pay Button */}
          <button
            type="submit"
            disabled={!amount || !country || !paymentMethod || isSubmitting}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-md font-medium text-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
          >
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Processing...
              </>
            ) : (
              'Pay Now'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

