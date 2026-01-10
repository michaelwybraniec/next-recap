'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function StripeArchitecturePage() {
  const mermaidRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && mermaidRef.current) {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js';
      script.onload = () => {
        if ((window as any).mermaid) {
          (window as any).mermaid.initialize({ 
            startOnLoad: true, 
            theme: 'default',
            flowchart: {
              useMaxWidth: true,
              htmlLabels: true,
              curve: 'basis'
            }
          });
          (window as any).mermaid.contentLoaded();
        }
      };
      document.head.appendChild(script);
      
      return () => {
        if (document.head.contains(script)) {
          document.head.removeChild(script);
        }
      };
    }
  }, []);

  return (
    <main>
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/" style={{ marginBottom: '1rem', display: 'inline-block' }}>
          ← Back to Home
        </Link>
        <h1>Stripe Payment Architecture</h1>
        <p style={{ marginTop: '0.5rem' }}>
          Complete payment flow and system architecture
        </p>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>Payment Flow Diagram</h2>
        <div 
          ref={mermaidRef}
          className="mermaid"
          style={{ 
            padding: '2rem', 
            border: '1px solid',
            minHeight: '500px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {`flowchart LR
    subgraph Client["Client-Side"]
        A["User fills form"] --> B["Calculate Surcharge<br/>useSurchargeCalculation"]
        B --> C["Display Fee Breakdown"]
        C --> D["User clicks Pay Now"]
    end
    
    subgraph API1["API: Create Intent"]
        E["POST /api/payments/create-intent"] --> F["Validate & Calculate"]
        F --> G["Create PaymentIntent"]
    end
    
    subgraph Stripe["Stripe Platform"]
        H["PaymentIntent Created"] --> I["Return client_secret"]
    end
    
    subgraph Client2["Client: Payment"]
        J["Stripe.js collects<br/>payment method"] --> K["Submit to Stripe"]
    end
    
    subgraph API2["API: Confirm"]
        L["POST /api/payments/confirm"] --> M["Confirm PaymentIntent"]
        M --> N["Store metadata"]
    end
    
    D --> E
    G --> H
    I --> J
    K --> L
    N --> O["Payment Complete ✓"]
    
    style Client fill:#e3f2fd
    style API1 fill:#f3e5f5
    style Stripe fill:#fff3e0
    style Client2 fill:#e3f2fd
    style API2 fill:#f3e5f5
    style O fill:#e8f5e9`}
        </div>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>Component Architecture</h2>
        
        <div style={{ marginBottom: '2rem' }}>
          <h3>Client-Side Components</h3>
          <div style={{ padding: '1rem', border: '1px solid', fontSize: '0.9rem' }}>
            <div style={{ marginBottom: '1rem' }}>
              <strong>app/checkout/page.tsx</strong>
              <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Main checkout page component
              </div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <strong>components/FeeBreakdown.tsx</strong>
              <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Displays base amount, surcharge, and total
              </div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <strong>components/CountrySelector.tsx</strong>
              <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Country selection dropdown
              </div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <strong>components/PaymentMethodSelector.tsx</strong>
              <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Payment method selection dropdown
              </div>
            </div>
            <div>
              <strong>hooks/useSurchargeCalculation.ts</strong>
              <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Real-time surcharge calculation hook
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3>Server-Side API Routes</h3>
          <div style={{ padding: '1rem', border: '1px solid', fontSize: '0.9rem' }}>
            <div style={{ marginBottom: '1rem' }}>
              <strong>app/api/payments/create-intent/route.ts</strong>
              <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Creates Stripe PaymentIntent with surcharge
              </div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <strong>app/api/payments/confirm/route.ts</strong>
              <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Confirms payment and stores metadata
              </div>
            </div>
            <div>
              <strong>app/api/payments/route.ts</strong>
              <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                General payments endpoint
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3>Stripe Integration Layer</h3>
          <div style={{ padding: '1rem', border: '1px solid', fontSize: '0.9rem' }}>
            <div style={{ marginBottom: '1rem' }}>
              <strong>lib/stripe.ts</strong>
              <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Stripe SDK initialization (server-side only)
              </div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <strong>lib/stripe/errors.ts</strong>
              <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Custom error types and handling
              </div>
            </div>
            <div>
              <strong>lib/stripe/helpers.ts</strong>
              <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Helper functions for Stripe operations
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3>Data Storage Layer</h3>
          <div style={{ padding: '1rem', border: '1px solid', fontSize: '0.9rem' }}>
            <div style={{ marginBottom: '1rem' }}>
              <strong>lib/data/storage.ts</strong>
              <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Memory-efficient storage for payment metadata
              </div>
            </div>
            <div>
              <strong>lib/data/loader.ts</strong>
              <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Memory-efficient loading of nested payment data
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>Security Architecture</h2>
        <div style={{ padding: '1rem', border: '1px solid', fontSize: '0.9rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Server-Side Secret Key</strong>
            <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
              Stripe secret key stored in environment variables (never exposed to client)
            </div>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Client-Side Publishable Key</strong>
            <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
              Stripe publishable key used in Stripe.js (safe to expose)
            </div>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Payment Intent Pattern</strong>
            <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
              PaymentIntent created server-side, confirmed with client_secret
            </div>
          </div>
          <div>
            <strong>Surcharge Verification</strong>
            <div style={{ marginLeft: '1rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
              Surcharge calculated on both client (UX) and server (security)
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2>Key Implementation Files</h2>
        <pre style={{ 
          padding: '1rem', 
          border: '1px solid', 
          overflow: 'auto',
          fontSize: '0.85rem',
          fontFamily: 'monospace',
          lineHeight: '1.5'
        }}>
{`lib/stripe.ts
├── Stripe SDK initialization
└── Server-side only (uses STRIPE_SECRET_KEY)

app/api/payments/create-intent/route.ts
├── Validates request
├── Calculates surcharge
├── Creates PaymentIntent
└── Returns client_secret

app/api/payments/confirm/route.ts
├── Confirms PaymentIntent
├── Handles errors
└── Stores payment metadata

hooks/useSurchargeCalculation.ts
├── Real-time surcharge calculation
├── Client-side only
└── Uses lib/surcharge/calculator.ts`}
        </pre>
      </div>

      <div>
        <h2>References</h2>
        <ul style={{ marginLeft: '2rem' }}>
          <li>
            <code>lib/stripe.ts</code> - Stripe SDK initialization
          </li>
          <li>
            <code>app/api/payments/create-intent/route.ts</code> - PaymentIntent creation
          </li>
          <li>
            <code>app/api/payments/confirm/route.ts</code> - Payment confirmation
          </li>
          <li>
            <code>lib/surcharge/calculator.ts</code> - Surcharge calculation logic
          </li>
          <li>
            <code>lib/data/storage.ts</code> - Payment metadata storage
          </li>
          <li>
            <code>hooks/useSurchargeCalculation.ts</code> - Client-side surcharge hook
          </li>
        </ul>
      </div>
    </main>
  );
}
