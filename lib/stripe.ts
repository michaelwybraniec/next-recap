import Stripe from 'stripe';

/**
 * Server-side Stripe instance
 * Use this in API routes and server components
 * 
 * Note: Initialized lazily to handle missing env vars during build
 */
function getStripeInstance(): Stripe {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error('STRIPE_SECRET_KEY environment variable is not set');
  }
  return new Stripe(secretKey, {
    apiVersion: '2025-12-15.clover',
    typescript: true,
  });
}

// Lazy initialization to avoid errors during build
let stripeInstance: Stripe | null = null;

export const stripe = new Proxy({} as Stripe, {
  get(_target, prop) {
    if (!stripeInstance) {
      stripeInstance = getStripeInstance();
    }
    const value = stripeInstance[prop as keyof Stripe];
    if (typeof value === 'function') {
      return value.bind(stripeInstance);
    }
    return value;
  },
});

