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
    <main>
      <div style={{ marginBottom: '2rem' }}>
        <h1>Checkout</h1>
        <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
          Complete your payment securely
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="amount">Amount (EUR)</label>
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
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <CountrySelector
            value={country}
            onChange={handleCountryChange}
            label="Country"
            required
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <PaymentMethodSelector
            value={paymentMethod}
            onChange={handlePaymentMethodChange}
            label="Payment Method"
            required
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <FeeBreakdown
            baseAmount={parseFloat(amount) || 0}
            surcharge={surcharge}
            currency="EUR"
          />
        </div>

        {error && (
          <div style={{ 
            marginBottom: '1.5rem', 
            padding: '1rem', 
            background: '#fee',
            border: '1px solid #fcc',
            borderRadius: '4px',
            color: '#c00'
          }}>
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={!amount || !country || !paymentMethod || isSubmitting}
          style={{ width: '100%' }}
        >
          {isSubmitting ? 'Processing...' : 'Pay Now'}
        </button>
      </form>
    </main>
  );
}

