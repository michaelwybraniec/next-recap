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
    Start([User starts checkout]) --> Step1[1. User fills form<br/>Amount + Country + Payment Method]
    
    Step1 --> Step2[2. Client calculates surcharge<br/>useSurchargeCalculation hook<br/>Real-time UX preview]
    
    Step2 --> Step3[3. User clicks Pay Now]
    
    Step3 --> Step4[4. POST /api/payments/create-intent<br/>Server validates request]
    
    Step4 --> Step5[5. Server calculates surcharge<br/>Verification for security<br/>lib/surcharge/calculator.ts]
    
    Step5 --> Step6[6. Server creates PaymentIntent<br/>Stripe SDK creates intent<br/>with total amount + metadata]
    
    Step6 --> Step7[7. Stripe returns client_secret<br/>to server]
    
    Step7 --> Step8[8. Server returns client_secret<br/>to client]
    
    Step8 --> Step9[9. Client: Stripe.js<br/>Collects payment method details<br/>Card number, expiry, etc.]
    
    Step9 --> Step10[10. Client confirms payment<br/>Stripe.js confirms with Stripe API<br/>Direct client-to-Stripe]
    
    Step10 --> Step11[11. Stripe processes payment<br/>Charges the card]
    
    Step11 --> Step12{Payment Result}
    
    Step12 -->|Success| Step13[12a. Payment Succeeded<br/>Stripe.js returns success<br/>to client]
    Step12 -->|Failed| Step16[12b. Payment Failed<br/>Stripe.js returns error<br/>to client]
    
    Step13 --> Step14[13. Client shows success<br/>Redirects or shows confirmation]
    
    Step13 --> Step15[14. Client notifies server<br/>POST /api/payments/confirm<br/>Store payment metadata]
    
    Step15 --> Step17[15. Server stores data<br/>lib/data/storage.ts<br/>Payment metadata persisted]
    
    Step17 --> End([Payment Complete])
    
    Step16 --> Error([Payment Failed<br/>Show error to user])
    
    Note1[Note: Stripe also sends webhooks<br/>asynchronously for status updates<br/>These are handled separately]
    
    style Step12 fill:#fff9c4,stroke:#f57f17,stroke-width:2px
    style Step13 fill:#e8f5e9,stroke:#388e3c,stroke-width:2px
    style Step14 fill:#e8f5e9,stroke:#388e3c,stroke-width:2px
    style Step15 fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style Step16 fill:#ffebee,stroke:#c62828,stroke-width:2px
    style Step17 fill:#e8f5e9,stroke:#388e3c,stroke-width:2px
    style Error fill:#ffebee,stroke:#c62828,stroke-width:3px
    style Note1 fill:#f5f5f5,stroke:#757575,stroke-width:1px,stroke-dasharray: 5 5
    
    style Start fill:#e1f5ff,stroke:#01579b,stroke-width:3px
    style Step1 fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    style Step2 fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    style Step3 fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    style Step4 fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style Step5 fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style Step6 fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style Step7 fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    style Step8 fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style Step9 fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    style Step10 fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    style Step11 fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    style Step12 fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style Step13 fill:#e8f5e9,stroke:#388e3c,stroke-width:2px
    style Step14 fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    style Step15 fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style End fill:#e8f5e9,stroke:#2e7d32,stroke-width:3px`}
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
