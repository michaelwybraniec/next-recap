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
      <label htmlFor="country">
        {label}
        {required && <span style={{ color: '#c00', marginLeft: '0.25rem' }}>*</span>}
      </label>
      <select
        id="country"
        name="country"
        value={value}
        onChange={handleChange}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? 'country-error' : undefined}
        style={{
          borderColor: error ? '#fcc' : '#ddd'
        }}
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
          style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#c00' }}
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

