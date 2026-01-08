import Stripe from 'stripe';

/**
 * Server-side Stripe instance
 * Use this in API routes and server components
 */
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2025-12-15.clover',
  typescript: true,
});

