'use client';

import { useState } from 'react';

/**
 * Checkout page component
 * 
 * Clean, modern checkout page with transparent fee breakdown
 * Demonstrates React and Next.js best practices
 */
export default function CheckoutPage() {
  const [amount, setAmount] = useState<string>('');
  const [country, setCountry] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>('');

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
  };

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCountry(e.target.value);
  };

  const handlePaymentMethodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPaymentMethod(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Payment processing will be implemented in later tasks
    console.log('Payment submitted:', { amount, country, paymentMethod });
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

          {/* Country Selector (Placeholder for Task 5.3) */}
          <div className="mb-6">
            <label
              htmlFor="country"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Country
            </label>
            <select
              id="country"
              name="country"
              value={country}
              onChange={handleCountryChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg bg-white"
            >
              <option value="">Select a country</option>
              <option value="FR">France</option>
              <option value="DE">Germany</option>
              <option value="ES">Spain</option>
              <option value="IT">Italy</option>
              <option value="US">United States</option>
            </select>
          </div>

          {/* Payment Method Selector (Placeholder for Task 5.4) */}
          <div className="mb-6">
            <label
              htmlFor="paymentMethod"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Payment Method
            </label>
            <select
              id="paymentMethod"
              name="paymentMethod"
              value={paymentMethod}
              onChange={handlePaymentMethodChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg bg-white"
            >
              <option value="">Select a payment method</option>
              <option value="credit_card">Credit Card</option>
              <option value="debit_card">Debit Card</option>
              <option value="paypal">PayPal</option>
              <option value="cash">Cash</option>
              <option value="transfer">Bank Transfer</option>
            </select>
          </div>

          {/* Fee Breakdown Section (Placeholder for Task 5.2) */}
          <div className="mb-6 border-t border-gray-200 pt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Fee Breakdown
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Base Amount</span>
                <span>€{amount || '0.00'}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Surcharge</span>
                <span>€0.00</span>
              </div>
              <div className="flex justify-between text-lg font-semibold text-gray-900 pt-2 border-t border-gray-200">
                <span>Total</span>
                <span>€{amount || '0.00'}</span>
              </div>
            </div>
          </div>

          {/* Pay Button */}
          <button
            type="submit"
            disabled={!amount || !country || !paymentMethod}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-md font-medium text-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
}

