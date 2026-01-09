import Link from 'next/link';
import { EU_COUNTRIES } from '@/lib/surcharge/config';
import { PAYMENT_METHOD_CONFIG } from '@/lib/surcharge/config';

export default function SurchargeDetailsPage() {
  return (
    <main>
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/" style={{ marginBottom: '1rem', display: 'inline-block' }}>
          ← Back to Home
        </Link>
        <h1>Surcharge Calculation Logic</h1>
        <p style={{ marginTop: '0.5rem' }}>
          Detailed explanation of how payment surcharges are calculated
        </p>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>Overview</h2>
        <p style={{ marginBottom: '1rem' }}>
          Payment surcharges are calculated based on three factors:
        </p>
        <ol style={{ marginLeft: '2rem', marginBottom: '1rem' }}>
          <li>Payment method (Credit Card, Debit Card, PayPal, Cash, Transfer)</li>
          <li>Customer country (EU vs Non-EU)</li>
          <li>Payment amount (for conditional fees like Cash)</li>
        </ol>
        <p style={{ fontSize: '0.9rem', marginTop: '1rem' }}>
          <strong>Reference:</strong> Implementation in{' '}
          <code>lib/surcharge/calculator.ts</code>. See{' '}
          <code>docs/surcharge-eur.md</code> for detailed requirements.
        </p>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>EU PSD2 Regulations</h2>
        <p style={{ marginBottom: '1rem' }}>
          Under EU PSD2 (Payment Services Directive 2), surcharges for consumer credit and debit cards are banned in the following countries:
        </p>
        <ul style={{ marginLeft: '2rem', marginBottom: '1rem' }}>
          {EU_COUNTRIES.map((code) => (
            <li key={code}>{code}</li>
          ))}
        </ul>
        <p style={{ marginBottom: '1rem' }}>
          <strong>Important:</strong> This ban applies only to credit and debit cards. Other payment methods (PayPal, Cash, Transfer) may still have surcharges in EU countries.
        </p>
        <p style={{ fontSize: '0.9rem', marginTop: '1rem' }}>
          <strong>Reference:</strong> Country rules implemented in{' '}
          <code>lib/surcharge/country-rules.ts</code>. See also{' '}
          <code>docs/surcharge-eur.md</code> for detailed requirements.
        </p>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>Payment Method Fee Structure</h2>
        <div style={{ marginTop: '1.5rem' }}>
          {Object.entries(PAYMENT_METHOD_CONFIG).map(([method, config]) => (
            <div key={method} style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid' }}>
              <h3 style={{ textTransform: 'capitalize', marginBottom: '0.75rem' }}>
                {method.replace('_', ' ')}
              </h3>
              <div style={{ marginLeft: '1rem' }}>
                {config.type === 'percentage' && config.rate !== undefined && (
                  <div>
                    <p><strong>Type:</strong> Percentage-based</p>
                    <p><strong>Rate:</strong> {(config.rate * 100).toFixed(2)}%</p>
                    <p><strong>Calculation:</strong> Amount × {config.rate}</p>
                    <p><strong>EU Restriction:</strong> Banned for consumer cards in EU countries</p>
                  </div>
                )}
                {config.type === 'flat' && config.amount !== undefined && (
                  <div>
                    <p><strong>Type:</strong> Flat fee</p>
                    <p><strong>Amount:</strong> €{config.amount.toFixed(2)}</p>
                    <p><strong>Calculation:</strong> Fixed €{config.amount.toFixed(2)} regardless of amount</p>
                    <p><strong>EU Restriction:</strong> Not applicable (allowed in EU)</p>
                  </div>
                )}
                {config.type === 'conditional' && config.threshold !== undefined && config.amount !== undefined && (
                  <div>
                    <p><strong>Type:</strong> Conditional flat fee</p>
                    <p><strong>Threshold:</strong> €{config.threshold.toFixed(2)}</p>
                    <p><strong>Fee:</strong> €{config.amount.toFixed(2)} (only if amount &gt; €{config.threshold.toFixed(2)})</p>
                    <p><strong>Calculation:</strong> If amount &gt; €{config.threshold.toFixed(2)}, charge €{config.amount.toFixed(2)}, otherwise €0.00</p>
                  </div>
                )}
                {config.type === 'none' && (
                  <div>
                    <p><strong>Type:</strong> No surcharge</p>
                    <p><strong>Calculation:</strong> €0.00</p>
                  </div>
                )}
                <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                  <strong>Label:</strong> {config.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>Calculation Examples</h2>
        <div style={{ marginTop: '1.5rem' }}>
          <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid' }}>
            <h3>Example 1: US Customer, Credit Card, €100</h3>
            <ul style={{ marginLeft: '2rem', marginTop: '0.5rem' }}>
              <li>Country: US (Non-EU, surcharge allowed)</li>
              <li>Payment Method: Credit Card (2.5%)</li>
              <li>Base Amount: €100.00</li>
              <li>Surcharge: €100.00 × 0.025 = €2.50</li>
              <li><strong>Total: €102.50</strong></li>
            </ul>
          </div>

          <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid' }}>
            <h3>Example 2: France Customer, Credit Card, €100</h3>
            <ul style={{ marginLeft: '2rem', marginTop: '0.5rem' }}>
              <li>Country: FR (EU, surcharge banned for cards)</li>
              <li>Payment Method: Credit Card</li>
              <li>Base Amount: €100.00</li>
              <li>Surcharge: €0.00 (EU PSD2 ban)</li>
              <li>Legal Note: "Surcharge banned under EU PSD2 for consumer cards"</li>
              <li><strong>Total: €100.00</strong></li>
            </ul>
          </div>

          <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid' }}>
            <h3>Example 3: Any Country, PayPal, €100</h3>
            <ul style={{ marginLeft: '2rem', marginTop: '0.5rem' }}>
              <li>Payment Method: PayPal (flat fee)</li>
              <li>Base Amount: €100.00</li>
              <li>Surcharge: €0.35 (flat fee, not affected by EU restrictions)</li>
              <li><strong>Total: €100.35</strong></li>
            </ul>
          </div>

          <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid' }}>
            <h3>Example 4: Any Country, Cash, €1500</h3>
            <ul style={{ marginLeft: '2rem', marginTop: '0.5rem' }}>
              <li>Payment Method: Cash (conditional)</li>
              <li>Base Amount: €1500.00</li>
              <li>Condition: Amount &gt; €1000, so surcharge applies</li>
              <li>Surcharge: €5.00</li>
              <li><strong>Total: €1505.00</strong></li>
            </ul>
          </div>

          <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid' }}>
            <h3>Example 5: Any Country, Bank Transfer, €100</h3>
            <ul style={{ marginLeft: '2rem', marginTop: '0.5rem' }}>
              <li>Payment Method: Bank Transfer (SEPA)</li>
              <li>Base Amount: €100.00</li>
              <li>Surcharge: €0.00 (no surcharge for transfers)</li>
              <li><strong>Total: €100.00</strong></li>
            </ul>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>Technical Implementation</h2>
        <div style={{ marginTop: '1.5rem' }}>
          <h3>Calculation Flow</h3>
          <ol style={{ marginLeft: '2rem', marginTop: '0.5rem' }}>
            <li>Check country code against EU countries list</li>
            <li>Determine if surcharge is allowed (EU ban for credit/debit cards)</li>
            <li>Apply payment method fee structure:
              <ul style={{ marginLeft: '2rem', marginTop: '0.5rem' }}>
                <li>Percentage: amount × rate</li>
                <li>Flat: fixed amount</li>
                <li>Conditional: check threshold, apply if met</li>
                <li>None: €0.00</li>
              </ul>
            </li>
            <li>Round to 2 decimal places</li>
            <li>Return surcharge result with label and legal note</li>
          </ol>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h3>Code Structure</h3>
          <ul style={{ marginLeft: '2rem', marginTop: '0.5rem' }}>
            <li><code>lib/surcharge/calculator.ts</code> - Main calculation logic</li>
            <li><code>lib/surcharge/country-rules.ts</code> - EU country restrictions</li>
            <li><code>lib/surcharge/config.ts</code> - Payment method configurations</li>
            <li><code>types/surcharge.ts</code> - TypeScript type definitions</li>
            <li><code>docs/surcharge-eur.md</code> - Detailed requirements and specifications</li>
          </ul>
        </div>
      </div>

      <div style={{ marginTop: '3rem', padding: '1.5rem', border: '1px solid' }}>
        <h2>Try It Out</h2>
        <p style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
          Test the surcharge calculation with different combinations:
        </p>
        <Link href="/checkout" style={{ 
          display: 'inline-block',
          padding: '0.75rem 1.5rem',
          border: '1px solid',
          textDecoration: 'none'
        }}>
          Go to Checkout →
        </Link>
      </div>
    </main>
  );
}

