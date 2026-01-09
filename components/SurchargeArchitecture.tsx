'use client';

/**
 * Surcharge Architecture Visualization Component
 * 
 * Displays the component structure and architecture of the surcharge calculation system
 */
export default function SurchargeArchitecture() {
  return (
    <div style={{ marginTop: '3rem', padding: '2rem', border: '1px solid', textAlign: 'left', maxWidth: '800px', margin: '3rem auto 0' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>Surcharge System Architecture</h2>
      
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Components</h3>
        <div style={{ fontSize: '0.9rem', lineHeight: '1.8' }}>
          <div style={{ marginBottom: '1rem', padding: '0.75rem', border: '1px solid' }}>
            <div style={{ fontFamily: 'monospace', marginBottom: '0.25rem' }}>
              <strong>lib/surcharge/calculator.ts</strong>
            </div>
            <div style={{ fontSize: '0.85rem' }}>
              Main calculation logic - calculates surcharge based on amount, method, and country
            </div>
          </div>
          
          <div style={{ marginBottom: '1rem', padding: '0.75rem', border: '1px solid' }}>
            <div style={{ fontFamily: 'monospace', marginBottom: '0.25rem' }}>
              <strong>lib/surcharge/country-rules.ts</strong>
            </div>
            <div style={{ fontSize: '0.85rem' }}>
              EU country restrictions - determines if surcharge is allowed based on country code
            </div>
          </div>
          
          <div style={{ marginBottom: '1rem', padding: '0.75rem', border: '1px solid' }}>
            <div style={{ fontFamily: 'monospace', marginBottom: '0.25rem' }}>
              <strong>lib/surcharge/config.ts</strong>
            </div>
            <div style={{ fontSize: '0.85rem' }}>
              Payment method configurations - fee structures for each payment method type
            </div>
          </div>
          
          <div style={{ marginBottom: '1rem', padding: '0.75rem', border: '1px solid' }}>
            <div style={{ fontFamily: 'monospace', marginBottom: '0.25rem' }}>
              <strong>types/surcharge.ts</strong>
            </div>
            <div style={{ fontSize: '0.85rem' }}>
              TypeScript type definitions - PaymentMethod, CountryCode, SurchargeResult
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Data Flow</h3>
        <div style={{ fontSize: '0.9rem', padding: '1rem', border: '1px solid' }}>
          <div style={{ marginBottom: '0.75rem' }}>
            <strong>1.</strong> Input: Amount (EUR) + Payment Method + Country Code
          </div>
          <div style={{ marginBottom: '0.75rem', marginLeft: '1rem' }}>
            ↓
          </div>
          <div style={{ marginBottom: '0.75rem' }}>
            <strong>2.</strong> Country Rule Check: <code>country-rules.ts</code> → determines if surcharge allowed
          </div>
          <div style={{ marginBottom: '0.75rem', marginLeft: '1rem' }}>
            ↓
          </div>
          <div style={{ marginBottom: '0.75rem' }}>
            <strong>3.</strong> Method Config: <code>config.ts</code> → retrieves fee structure for payment method
          </div>
          <div style={{ marginBottom: '0.75rem', marginLeft: '1rem' }}>
            ↓
          </div>
          <div style={{ marginBottom: '0.75rem' }}>
            <strong>4.</strong> Calculation: <code>calculator.ts</code> → applies fee structure and country rules
          </div>
          <div style={{ marginBottom: '0.75rem', marginLeft: '1rem' }}>
            ↓
          </div>
          <div>
            <strong>5.</strong> Output: SurchargeResult (amount, label, legalNote, applied)
          </div>
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '1rem' }}>Payment Method Fee Types</h3>
        <div style={{ fontSize: '0.9rem' }}>
          <div style={{ marginBottom: '0.75rem', padding: '0.75rem', border: '1px solid' }}>
            <strong>Percentage:</strong> Credit Card (2.5%), Debit Card (1%)
          </div>
          <div style={{ marginBottom: '0.75rem', padding: '0.75rem', border: '1px solid' }}>
            <strong>Flat:</strong> PayPal (€0.35)
          </div>
          <div style={{ marginBottom: '0.75rem', padding: '0.75rem', border: '1px solid' }}>
            <strong>Conditional:</strong> Cash (€5 if amount &gt; €1000)
          </div>
          <div style={{ padding: '0.75rem', border: '1px solid' }}>
            <strong>None:</strong> Bank Transfer (€0)
          </div>
        </div>
      </div>
    </div>
  );
}

