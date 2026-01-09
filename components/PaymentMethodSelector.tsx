'use client';

import type { PaymentMethod } from '@/types/surcharge';

/**
 * Props for PaymentMethodSelector component
 */
interface PaymentMethodSelectorProps {
  /** Selected payment method */
  value: PaymentMethod | '';
  /** Callback when payment method changes */
  onChange: (method: PaymentMethod) => void;
  /** Optional label */
  label?: string;
  /** Optional error message */
  error?: string;
  /** Whether field is required */
  required?: boolean;
}

/**
 * Payment method data with display names and descriptions
 */
const PAYMENT_METHODS: Array<{
  value: PaymentMethod;
  label: string;
  description?: string;
}> = [
  {
    value: 'credit_card',
    label: 'Credit Card',
    description: 'Visa, Mastercard, American Express',
  },
  {
    value: 'debit_card',
    label: 'Debit Card',
    description: 'Direct debit from bank account',
  },
  {
    value: 'paypal',
    label: 'PayPal',
    description: 'Pay with your PayPal account',
  },
  {
    value: 'cash',
    label: 'Cash',
    description: 'Cash payment (may have surcharge for large amounts)',
  },
  {
    value: 'transfer',
    label: 'Bank Transfer',
    description: 'SEPA bank transfer (no surcharge)',
  },
];

/**
 * Payment Method Selector Component
 * 
 * Reusable payment method selector with all available payment methods
 * Demonstrates clean React component design with TypeScript
 */
export default function PaymentMethodSelector({
  value,
  onChange,
  label = 'Payment Method',
  error,
  required = false,
}: PaymentMethodSelectorProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const method = e.target.value as PaymentMethod;
    onChange(method);
  };

  return (
    <div>
      <label
        htmlFor="paymentMethod"
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <select
        id="paymentMethod"
        name="paymentMethod"
        value={value}
        onChange={handleChange}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? 'payment-method-error' : undefined}
        className={`w-full px-4 py-3 border rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg bg-white ${
          error
            ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
            : 'border-gray-300'
        }`}
      >
        <option value="">Select a payment method</option>
        {PAYMENT_METHODS.map((method) => (
          <option key={method.value} value={method.value}>
            {method.label}
            {method.description && ` - ${method.description}`}
          </option>
        ))}
      </select>
      {error && (
        <p
          id="payment-method-error"
          className="mt-2 text-sm text-red-600"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

