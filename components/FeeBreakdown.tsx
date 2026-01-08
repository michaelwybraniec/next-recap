'use client';

import type { SurchargeResult } from '@/types/surcharge';

/**
 * Props for FeeBreakdown component
 */
interface FeeBreakdownProps {
  /** Base amount in EUR */
  baseAmount: number;
  /** Surcharge calculation result */
  surcharge: SurchargeResult | null;
  /** Optional currency code (default: EUR) */
  currency?: string;
}

/**
 * Fee Breakdown Display Component
 * 
 * Displays transparent fee breakdown showing base amount, surcharge, and total
 * Demonstrates clean React component design with TypeScript
 */
export default function FeeBreakdown({
  baseAmount,
  surcharge,
  currency = 'EUR',
}: FeeBreakdownProps) {
  const surchargeAmount = surcharge?.amount || 0;
  const totalAmount = baseAmount + surchargeAmount;
  const hasSurcharge = surchargeAmount > 0;

  return (
    <div className="border-t border-gray-200 pt-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Fee Breakdown
      </h2>
      
      <div className="space-y-3">
        {/* Base Amount */}
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600">Base Amount</span>
          <span className="text-gray-900 font-medium">
            {formatCurrency(baseAmount, currency)}
          </span>
        </div>

        {/* Surcharge */}
        {surcharge && (
          <div className="flex justify-between items-center text-sm">
            <div className="flex flex-col">
              <span className="text-gray-600">{surcharge.label}</span>
              {surcharge.legalNote && (
                <span className="text-xs text-gray-500 mt-1">
                  {surcharge.legalNote}
                </span>
              )}
            </div>
            <span
              className={`font-medium ${
                hasSurcharge ? 'text-gray-900' : 'text-gray-500'
              }`}
            >
              {formatCurrency(surchargeAmount, currency)}
            </span>
          </div>
        )}

        {/* Total */}
        <div className="flex justify-between items-center pt-3 border-t border-gray-200">
          <span className="text-lg font-semibold text-gray-900">Total</span>
          <span className="text-lg font-semibold text-gray-900">
            {formatCurrency(totalAmount, currency)}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Formats currency amount with proper decimal places
 * 
 * @param amount - Amount to format
 * @param currency - Currency code
 * @returns Formatted currency string
 */
function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

