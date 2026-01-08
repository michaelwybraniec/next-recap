/**
 * Confirm Payment API route
 * 
 * Confirms a Stripe payment intent and stores payment metadata
 */

import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { handleStripeError } from '@/lib/stripe/errors';
import { createEfficientStorage } from '@/lib/data/storage';
import type { PaymentMetadata } from '@/types/payment-metadata';

// Mark route as dynamic to prevent static generation
export const dynamic = 'force-dynamic';

/**
 * Request body schema for confirming payment
 */
interface ConfirmPaymentRequest {
  paymentIntentId: string;
}

/**
 * Response schema for payment confirmation
 */
interface ConfirmPaymentResponse {
  status: string;
  paymentIntentId: string;
  amount: number;
  metadata?: {
    baseAmount?: string;
    surchargeAmount?: string;
    paymentMethod?: string;
    countryCode?: string;
  };
}

/**
 * POST /api/payments/confirm
 * 
 * Confirms a Stripe payment intent
 */
export async function POST(request: NextRequest) {
  try {
    // Parse and validate request body
    const body: ConfirmPaymentRequest = await request.json();

    if (!body.paymentIntentId) {
      return NextResponse.json(
        { error: 'Payment intent ID is required.' },
        { status: 400 }
      );
    }

    const { paymentIntentId } = body;

    // Confirm the payment intent (this also retrieves it)
    const confirmedIntent = await stripe.paymentIntents.confirm(paymentIntentId);

    // Store payment metadata using efficient data structures (Epic 3)
    const storage = createEfficientStorage();
    
    // Create payment metadata structure
    const paymentMetadata: PaymentMetadata = {
      order: {
        id: confirmedIntent.id,
        amount: confirmedIntent.amount / 100, // Convert from cents to EUR
        currency: confirmedIntent.currency,
        surcharge: {
          amount: parseFloat(confirmedIntent.metadata.surchargeAmount || '0'),
          method: confirmedIntent.metadata.paymentMethod as any,
          countryCode: confirmedIntent.metadata.countryCode || '',
          calculation: {
            amount: parseFloat(confirmedIntent.metadata.surchargeAmount || '0'),
            label: confirmedIntent.metadata.surchargeLabel || '',
            legalNote: confirmedIntent.metadata.legalNote || '',
            applied: confirmedIntent.metadata.surchargeApplied === 'true',
          },
          timestamp: new Date(),
        },
        customer: {
          country: confirmedIntent.metadata.countryCode || '',
        },
        items: [],
        createdAt: new Date(confirmedIntent.created * 1000),
        status: confirmedIntent.status === 'succeeded' ? 'completed' : 'processing',
      },
      metadata: {
        stripePaymentIntentId: confirmedIntent.id,
        processedAt: new Date(),
      },
    };

    // Store using efficient storage (incremental storage will be used when updating)
    storage.setBase(paymentMetadata);

    // Prepare response
    const response: ConfirmPaymentResponse = {
      status: confirmedIntent.status,
      paymentIntentId: confirmedIntent.id,
      amount: confirmedIntent.amount,
      metadata: confirmedIntent.metadata,
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    const errorResponse = handleStripeError(error);
    return NextResponse.json(
      { error: errorResponse.message, code: errorResponse.code, type: errorResponse.type },
      { status: errorResponse.statusCode }
    );
  }
}

