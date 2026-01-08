/**
 * Create Payment Intent API route
 * 
 * Creates a Stripe payment intent with surcharge included in the total amount
 */

import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { calculateSurcharge } from '@/lib/surcharge/calculator';
import { handleStripeError } from '@/lib/stripe/errors';
import type { PaymentMethod, CountryCode } from '@/types/surcharge';

// Mark route as dynamic to prevent static generation
export const dynamic = 'force-dynamic';

/**
 * Request body schema for creating payment intent
 */
interface CreateIntentRequest {
  amount: number; // Base amount in EUR
  currency?: string; // Default: 'eur'
  paymentMethod: PaymentMethod;
  countryCode: CountryCode;
}

/**
 * Response schema for payment intent creation
 */
interface CreateIntentResponse {
  clientSecret: string;
  paymentIntentId: string;
  amount: number; // Total amount in cents
  baseAmount: number; // Base amount in cents
  surchargeAmount: number; // Surcharge amount in cents
  metadata: {
    baseAmount: number;
    surchargeAmount: number;
    paymentMethod: PaymentMethod;
    countryCode: CountryCode;
  };
}

/**
 * POST /api/payments/create-intent
 * 
 * Creates a Stripe payment intent with surcharge calculation
 */
export async function POST(request: NextRequest) {
  try {
    // Parse and validate request body
    const body: CreateIntentRequest = await request.json();

    // Validate required fields
    if (!body.amount || body.amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount. Amount must be greater than 0.' },
        { status: 400 }
      );
    }

    if (!body.paymentMethod) {
      return NextResponse.json(
        { error: 'Payment method is required.' },
        { status: 400 }
      );
    }

    if (!body.countryCode) {
      return NextResponse.json(
        { error: 'Country code is required.' },
        { status: 400 }
      );
    }

    const { amount, currency = 'eur', paymentMethod, countryCode } = body;

    // Calculate surcharge
    const surchargeResult = calculateSurcharge(amount, paymentMethod, countryCode);
    const surchargeAmount = surchargeResult.amount;

    // Calculate total amount (base + surcharge)
    const totalAmount = amount + surchargeAmount;

    // Convert to cents for Stripe (Stripe amounts are in smallest currency unit)
    const totalAmountInCents = Math.round(totalAmount * 100);
    const baseAmountInCents = Math.round(amount * 100);
    const surchargeAmountInCents = Math.round(surchargeAmount * 100);

    // Create Stripe PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalAmountInCents,
      currency: currency.toLowerCase(),
      metadata: {
        baseAmount: amount.toString(),
        surchargeAmount: surchargeAmount.toString(),
        paymentMethod,
        countryCode,
        surchargeLabel: surchargeResult.label,
        surchargeApplied: surchargeResult.applied.toString(),
        legalNote: surchargeResult.legalNote,
      },
    });

    // Return response
    const response: CreateIntentResponse = {
      clientSecret: paymentIntent.client_secret || '',
      paymentIntentId: paymentIntent.id,
      amount: totalAmountInCents,
      baseAmount: baseAmountInCents,
      surchargeAmount: surchargeAmountInCents,
      metadata: {
        baseAmount: amount,
        surchargeAmount,
        paymentMethod,
        countryCode,
      },
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    const errorResponse = handleStripeError(error);
    return NextResponse.json(
      { error: errorResponse.message, code: errorResponse.code, type: errorResponse.type },
      { status: errorResponse.statusCode }
    );
  }
}

