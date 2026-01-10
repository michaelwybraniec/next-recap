'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export default function StripeArchitecturePage() {
  const mermaidRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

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
              curve: 'basis',
              padding: 20,
              nodeSpacing: 50,
              rankSpacing: 80
            },
            themeVariables: {
              fontSize: '14px'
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

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.2, 0.5));
  };

  const handleReset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ margin: 0 }}>Payment Flow Diagram</h2>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={handleZoomIn}
              style={{
                padding: '0.5rem 1rem',
                border: '1px solid',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              Zoom In +
            </button>
            <button
              onClick={handleZoomOut}
              style={{
                padding: '0.5rem 1rem',
                border: '1px solid',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              Zoom Out −
            </button>
            <button
              onClick={handleReset}
              style={{
                padding: '0.5rem 1rem',
                border: '1px solid',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              Reset
            </button>
          </div>
        </div>
        <div
          ref={containerRef}
          style={{
            border: '1px solid',
            overflow: 'auto',
            position: 'relative',
            minHeight: '600px',
            maxHeight: '800px',
            width: '100%',
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none'
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <div
            ref={mermaidRef}
            className="mermaid"
            style={{
              transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
              transformOrigin: '0 0',
              padding: '2rem',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: isDragging ? 'none' : 'transform 0.1s ease-out'
            }}
          >
          {`graph TB
    subgraph Client["Client-Side (Browser)"]
        UI[Checkout Page<br/>app/checkout/page.tsx]
        Components[UI Components<br/>FeeBreakdown, Selectors]
        Hook[useSurchargeCalculation<br/>Real-time surcharge calc]
        StripeJS[Stripe.js<br/>Payment method collection]
    end
    
    subgraph Server["Server-Side (Next.js API)"]
        API1[Create PaymentIntent<br/>/api/payments/create-intent]
        API2[Confirm PaymentIntent<br/>/api/payments/confirm]
        Calc[Surcharge Calculator<br/>lib/surcharge/calculator.ts]
        Rules[Country Rules<br/>lib/surcharge/country-rules.ts]
        Config[Payment Config<br/>lib/surcharge/config.ts]
    end
    
    subgraph StripeLayer["Stripe Integration"]
        StripeSDK[Stripe SDK<br/>lib/stripe.ts]
        Errors[Error Handler<br/>lib/stripe/errors.ts]
        Helpers[Stripe Helpers<br/>lib/stripe/helpers.ts]
    end
    
    subgraph StripePlatform["Stripe Platform"]
        StripeAPI[Stripe API<br/>Payment Processing]
        Webhooks[Webhooks<br/>Payment status updates]
    end
    
    subgraph DataLayer["Data Persistence"]
        Storage[Data Storage<br/>lib/data/storage.ts]
        Loader[Data Loader<br/>lib/data/loader.ts]
        Types[Type Definitions<br/>types/surcharge.ts<br/>types/payment-metadata.ts]
    end
    
    UI --> Components
    UI --> Hook
    Hook --> Calc
    
    UI -->|1. POST create-intent| API1
    API1 --> Calc
    API1 --> Rules
    API1 --> Config
    API1 --> StripeSDK
    StripeSDK --> StripeAPI
    StripeAPI -->|2. Returns client_secret| UI
    
    UI -->|3. Stripe.js confirm| StripeJS
    StripeJS -->|4. Direct to Stripe| StripeAPI
    StripeAPI -->|5. Payment confirmed| StripeJS
    
    UI -->|6. POST confirm| API2
    API2 --> StripeSDK
    API2 --> Storage
    Storage --> Loader
    Storage --> Types
    Loader --> Types
    
    StripeAPI -->|7. Webhook events| Webhooks
    Webhooks -.->|Async updates| Server
    
    Calc --> Rules
    Calc --> Config
    StripeSDK --> Errors
    StripeSDK --> Helpers
    
    style Client fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    style Server fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style StripeLayer fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    style StripePlatform fill:#ffebee,stroke:#c62828,stroke-width:2px
    style DataLayer fill:#e8f5e9,stroke:#388e3c,stroke-width:2px`}
          </div>
        </div>
        <div style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
          <strong>Controls:</strong> Click and drag to pan • Use buttons to zoom • Reset to restore default view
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
