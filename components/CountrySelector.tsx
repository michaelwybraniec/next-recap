'use client';

import type { CountryCode } from '@/types/surcharge';

/**
 * Props for CountrySelector component
 */
interface CountrySelectorProps {
  /** Selected country code */
  value: CountryCode | '';
  /** Callback when country changes */
  onChange: (country: CountryCode) => void;
  /** Optional label */
  label?: string;
  /** Optional error message */
  error?: string;
  /** Whether field is required */
  required?: boolean;
}

/**
 * Country data with ISO codes and display names
 */
const COUNTRIES: Array<{ code: CountryCode; name: string }> = [
  { code: 'FR', name: 'France' },
  { code: 'DE', name: 'Germany' },
  { code: 'ES', name: 'Spain' },
  { code: 'IT', name: 'Italy' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'BE', name: 'Belgium' },
  { code: 'FI', name: 'Finland' },
  { code: 'PT', name: 'Portugal' },
  { code: 'US', name: 'United States' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
  { code: 'AT', name: 'Austria' },
  { code: 'CH', name: 'Switzerland' },
  { code: 'SE', name: 'Sweden' },
  { code: 'NO', name: 'Norway' },
  { code: 'DK', name: 'Denmark' },
  { code: 'IE', name: 'Ireland' },
  { code: 'PL', name: 'Poland' },
  { code: 'CZ', name: 'Czech Republic' },
];

/**
 * Country Selector Component
 * 
 * Reusable country selector with ISO country codes
 * Demonstrates clean React component design with TypeScript
 */
export default function CountrySelector({
  value,
  onChange,
  label = 'Country',
  error,
  required = false,
}: CountrySelectorProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const countryCode = e.target.value as CountryCode;
    onChange(countryCode);
  };

  return (
    <div>
      <label
        htmlFor="country"
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <select
        id="country"
        name="country"
        value={value}
        onChange={handleChange}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? 'country-error' : undefined}
        className={`w-full px-4 py-3 border rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg bg-white ${
          error
            ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
            : 'border-gray-300'
        }`}
      >
        <option value="">Select a country</option>
        {COUNTRIES.map((country) => (
          <option key={country.code} value={country.code}>
            {country.name} ({country.code})
          </option>
        ))}
      </select>
      {error && (
        <p
          id="country-error"
          className="mt-2 text-sm text-red-600"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

