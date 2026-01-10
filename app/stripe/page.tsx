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
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 300px', 
          gap: '1rem',
          marginBottom: '1rem'
        }}>
          <div>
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
          <div style={{ 
            padding: '1rem', 
            border: '1px solid',
            fontSize: '0.85rem',
            maxHeight: '800px',
            overflowY: 'auto'
          }}>
            <h3 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1rem' }}>Color Legend</h3>
            <div style={{ marginBottom: '1.5rem', padding: '0.75rem', border: '1px solid', fontSize: '0.8rem' }}>
              <div style={{ marginBottom: '0.5rem' }}>
                <span style={{ display: 'inline-block', width: '20px', height: '15px', background: '#e3f2fd', border: '1px solid #1976d2', marginRight: '0.5rem' }}></span>
                <strong>Blue:</strong> Client-Side Operations (Browser)
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <span style={{ display: 'inline-block', width: '20px', height: '15px', background: '#f3e5f5', border: '1px solid #7b1fa2', marginRight: '0.5rem' }}></span>
                <strong>Purple:</strong> Server-Side Operations (Next.js API)
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <span style={{ display: 'inline-block', width: '20px', height: '15px', background: '#fff3e0', border: '1px solid #f57c00', marginRight: '0.5rem' }}></span>
                <strong>Orange:</strong> Stripe Platform (External Service)
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <span style={{ display: 'inline-block', width: '20px', height: '15px', background: '#e8f5e9', border: '1px solid #388e3c', marginRight: '0.5rem' }}></span>
                <strong>Green:</strong> Success/Completion States
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <span style={{ display: 'inline-block', width: '20px', height: '15px', background: '#ffebee', border: '1px solid #c62828', marginRight: '0.5rem' }}></span>
                <strong>Red:</strong> Error/Failure States
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <span style={{ display: 'inline-block', width: '20px', height: '15px', background: '#fff9c4', border: '1px solid #f57f17', marginRight: '0.5rem' }}></span>
                <strong>Yellow:</strong> Decision Points
              </div>
            </div>
            <h3 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1rem' }}>Step Details</h3>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 1:</strong> User enters payment amount (EUR), selects country from dropdown, and chooses payment method (credit card, debit card, PayPal, cash, or bank transfer).
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 2:</strong> Client-side hook (useSurchargeCalculation) calculates surcharge in real-time as user changes inputs. Uses lib/surcharge/calculator.ts. Provides instant UX feedback.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 3:</strong> User reviews fee breakdown showing base amount, surcharge, and total. Clicks "Pay Now" button to proceed.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 4:</strong> Client sends POST request to /api/payments/create-intent with amount, paymentMethod, and countryCode. Server validates all required fields.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 5:</strong> Server recalculates surcharge using lib/surcharge/calculator.ts for security verification. Checks country rules and payment method config. This prevents client-side manipulation.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 6:</strong> Server initializes Stripe SDK (lib/stripe.ts) and calls stripe.paymentIntents.create() with total amount (base + surcharge) in cents, currency, and metadata (surcharge details, country, payment method).
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 7:</strong> Stripe API creates PaymentIntent and returns client_secret. This is a secure token that allows the client to confirm payment without exposing server credentials.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 8:</strong> Server returns client_secret, paymentIntentId, and metadata to the client. Client stores paymentIntentId for later confirmation.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 9:</strong> Client loads Stripe.js library and uses Stripe Elements or Checkout to collect payment method details (card number, expiry, CVC). This happens securely in the browser, never touching our server.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 10:</strong> Client calls Stripe.js confirmPayment() method with client_secret and payment method. This sends payment details directly to Stripe (PCI compliant), not through our server.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 11:</strong> Stripe processes the payment: validates card, checks funds, performs 3D Secure if required, and charges the card. Returns success or failure status.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 12:</strong> Decision point - Stripe returns payment result. If succeeded: status = "succeeded", if failed: error object with reason (insufficient funds, declined, etc.).
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 12a (Success):</strong> Payment succeeded. Stripe.js returns PaymentIntent object with status "succeeded". Client receives confirmation immediately.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 13:</strong> Client shows success message to user, redirects to success page, or displays confirmation. User sees payment was successful.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 14:</strong> Client sends POST to /api/payments/confirm with paymentIntentId. Server retrieves confirmed PaymentIntent from Stripe and stores payment metadata.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 15:</strong> Server uses lib/data/storage.ts to persist payment metadata using efficient data structures. Stores order details, surcharge info, customer data, and timestamps.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Step 12b (Failure):</strong> Payment failed. Stripe.js returns error (card declined, insufficient funds, expired card, etc.). Client displays error message to user.
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Webhooks (Async):</strong> Stripe sends webhook events (payment_intent.succeeded, payment_intent.payment_failed) to server endpoint. Used for async status updates, reconciliation, and handling edge cases where client confirmation might fail.
            </div>
          </div>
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
