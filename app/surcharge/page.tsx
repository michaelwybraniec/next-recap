import Link from 'next/link';

export default function SurchargePage() {
  return (
    <main>
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/" style={{ marginBottom: '1rem', display: 'inline-block' }}>
          ← Back to Home
        </Link>
        <h1>Surcharge System Architecture</h1>
        <p style={{ marginTop: '0.5rem' }}>
          Component structure and implementation details
        </p>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>types/surcharge.ts</h2>
        <pre style={{ 
          padding: '1rem', 
          border: '1px solid', 
          overflow: 'auto',
          fontSize: '0.85rem',
          fontFamily: 'monospace',
          lineHeight: '1.5'
        }}>
{`export type PaymentMethod = 
  | 'credit_card'
  | 'debit_card'
  | 'paypal'
  | 'cash'
  | 'transfer';

export type CountryCode = string;

export interface CountryRule {
  allowSurcharge: boolean;
  legalNote: string;
}

export interface SurchargeResult {
  amount: number;
  label: string;
  legalNote: string;
  applied: boolean;
}`}
        </pre>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>lib/surcharge/country-rules.ts</h2>
        <pre style={{ 
          padding: '1rem', 
          border: '1px solid', 
          overflow: 'auto',
          fontSize: '0.85rem',
          fontFamily: 'monospace',
          lineHeight: '1.5'
        }}>
{`export const EU_COUNTRIES: readonly CountryCode[] = [
  'FR', 'DE', 'ES', 'IT', 'NL', 'BE', 'FI', 'PT'
] as const;

export function getCountryRule(countryCode: CountryCode): CountryRule {
  const isEUCountry = EU_COUNTRIES.includes(
    countryCode as typeof EU_COUNTRIES[number]
  );

  if (isEUCountry) {
    return {
      allowSurcharge: false,
      legalNote: 'Surcharge banned under EU PSD2 for consumer cards',
    };
  }

  return {
    allowSurcharge: true,
    legalNote: 'Surcharge allowed – show transparently',
  };
}`}
        </pre>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>lib/surcharge/config.ts</h2>
        <pre style={{ 
          padding: '1rem', 
          border: '1px solid', 
          overflow: 'auto',
          fontSize: '0.85rem',
          fontFamily: 'monospace',
          lineHeight: '1.5'
        }}>
{`export interface PaymentMethodConfig {
  type: 'percentage' | 'flat' | 'conditional' | 'none';
  rate?: number;
  amount?: number;
  threshold?: number;
  label: string;
}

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
};`}
        </pre>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>lib/surcharge/calculator.ts</h2>
        <pre style={{ 
          padding: '1rem', 
          border: '1px solid', 
          overflow: 'auto',
          fontSize: '0.85rem',
          fontFamily: 'monospace',
          lineHeight: '1.5'
        }}>
{`export function calculateSurcharge(
  amountEUR: number,
  method: PaymentMethod,
  countryCode: CountryCode
): SurchargeResult {
  const { allowSurcharge, legalNote } = getCountryRule(countryCode);

  let surcharge = 0;
  let label = '';
  let applied = false;

  switch (method) {
    case 'credit_card':
      if (!allowSurcharge) {
        return {
          amount: 0,
          label: 'No surcharge (legal restriction)',
          legalNote,
          applied: false,
        };
      }
      surcharge = amountEUR * 0.025;
      label = 'Credit Card Fee (2.5%)';
      applied = true;
      break;

    case 'debit_card':
      if (!allowSurcharge) {
        return {
          amount: 0,
          label: 'No surcharge (legal restriction)',
          legalNote,
          applied: false,
        };
      }
      surcharge = amountEUR * 0.01;
      label = 'Debit Card Fee (1%)';
      applied = true;
      break;

    case 'paypal':
      surcharge = 0.35;
      label = 'PayPal Processing Fee (€0.35)';
      applied = true;
      break;

    case 'cash':
      if (amountEUR > 1000) {
        surcharge = 5;
        label = 'Large Cash Fee (€5)';
        applied = true;
      } else {
        surcharge = 0;
        label = 'No Surcharge (Cash)';
        applied = false;
      }
      break;

    case 'transfer':
      surcharge = 0;
      label = 'No Surcharge (SEPA Transfer)';
      applied = false;
      break;
  }

  return {
    amount: parseFloat(surcharge.toFixed(2)),
    label,
    legalNote,
    applied,
  };
}`}
        </pre>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>References</h2>
        <ul style={{ marginLeft: '2rem' }}>
          <li>
            <code>docs/surcharge-eur.md</code> - Detailed requirements and EU PSD2 regulations
          </li>
          <li>
            <code>lib/surcharge/calculator.ts</code> - Main calculation implementation
          </li>
          <li>
            <code>lib/surcharge/country-rules.ts</code> - EU country restrictions
          </li>
          <li>
            <code>lib/surcharge/config.ts</code> - Payment method fee configurations
          </li>
          <li>
            <code>types/surcharge.ts</code> - TypeScript type definitions
          </li>
        </ul>
      </div>
    </main>
  );
}

