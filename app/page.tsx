import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ textAlign: 'center', padding: '3rem 1rem' }}>
      <h1>Payment App</h1>
      <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
        Welcome to the payment app with Stripe integration and transparent surcharge calculation
      </p>

      <div style={{ 
        padding: '2rem', 
        marginBottom: '2rem',
        maxWidth: '600px',
        margin: '0 auto 2rem'
      }}>
        <h2 style={{ marginBottom: '1.5rem' }}>How It Works</h2>
        <div style={{ textAlign: 'left' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>1. Enter Payment Amount</h3>
            <p>Enter the amount you want to pay in EUR</p>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>2. Select Your Country</h3>
            <p>Choose your country to see applicable surcharge rules</p>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>3. Choose Payment Method</h3>
            <p>Select from Credit Card, Debit Card, PayPal, Cash, or Bank Transfer</p>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>4. Review Fee Breakdown</h3>
            <p>See transparent fee breakdown with surcharge calculation in real-time</p>
          </div>
          <div>
            <h3>5. Complete Payment</h3>
            <p>Click "Pay Now" to process your payment securely</p>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <Link href="/checkout" style={{ 
          display: 'inline-block',
          padding: '1rem 2rem',
          textDecoration: 'none',
          fontSize: '1.1rem',
          marginRight: '1rem',
          border: '1px solid'
        }}>
          Start Checkout →
        </Link>
        <Link href="/surcharge" style={{ 
          display: 'inline-block',
          padding: '1rem 2rem',
          textDecoration: 'none',
          fontSize: '1.1rem',
          marginRight: '1rem',
          border: '1px solid'
        }}>
          Surcharge Architecture →
        </Link>
        <Link href="/stripe" style={{ 
          display: 'inline-block',
          padding: '1rem 2rem',
          textDecoration: 'none',
          fontSize: '1.1rem',
          border: '1px solid'
        }}>
          Stripe Architecture →
        </Link>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        maxWidth: '800px',
        margin: '2rem auto 0'
      }}>
        <div style={{ padding: '1.5rem' }}>
          <h3>Real-Time Calculation</h3>
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Surcharge fees update instantly as you change inputs
          </p>
        </div>
        <div style={{ padding: '1.5rem' }}>
          <h3>EU PSD2 Compliant</h3>
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Transparent fee display with legal compliance information
          </p>
        </div>
        <div style={{ padding: '1.5rem' }}>
          <h3>Multiple Methods</h3>
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Support for 5 payment methods with different fee structures
          </p>
        </div>
      </div>
    </main>
  );
}

