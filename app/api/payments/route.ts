/**
 * Payments API route - Main entry point for payment operations
 * 
 * This route provides information about available payment endpoints
 */

import { NextResponse } from 'next/server';

// Mark route as dynamic
export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    message: 'Payments API',
    endpoints: {
      createIntent: '/api/payments/create-intent',
      confirm: '/api/payments/confirm',
    },
  });
}

