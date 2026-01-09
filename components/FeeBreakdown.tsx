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
    <div style={{ 
      borderTop: '1px solid', 
      paddingTop: '1.5rem',
      marginTop: '1.5rem'
    }}>
      <h2 style={{ marginBottom: '1rem' }}>Fee Breakdown</h2>
      
      <div>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          marginBottom: '0.75rem',
          fontSize: '0.9rem'
        }}>
          <span>Base Amount</span>
          <span style={{ fontWeight: '500' }}>
            {formatCurrency(baseAmount, currency)}
          </span>
        </div>

        {surcharge && (
          <>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              marginBottom: '0.75rem',
              fontSize: '0.9rem'
            }}>
              <div>
                <div>{surcharge.label}</div>
                {surcharge.legalNote && (
                  <div style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>
                    {surcharge.legalNote}
                  </div>
                )}
              </div>
              <span style={{ fontWeight: hasSurcharge ? '500' : '400' }}>
                {formatCurrency(surchargeAmount, currency)}
              </span>
            </div>
            
            {/* Additional Details */}
            {surcharge.applied && surchargeAmount > 0 && (
              <div style={{ 
                fontSize: '0.75rem', 
                marginTop: '0.5rem',
                padding: '0.75rem',
                border: '1px solid'
              }}>
                <div style={{ marginBottom: '0.25rem' }}>
                  <strong>Surcharge Applied:</strong> Yes
                </div>
                {baseAmount > 0 && (
                  <div>
                    <strong>Calculation:</strong> {getCalculationDetails(baseAmount, surchargeAmount)}
                  </div>
                )}
              </div>
            )}
            
            {!surcharge.applied && (
              <div style={{ 
                fontSize: '0.75rem', 
                marginTop: '0.5rem',
                padding: '0.75rem',
                border: '1px solid'
              }}>
                <div>
                  <strong>Surcharge Applied:</strong> No
                </div>
                {surcharge.legalNote && (
                  <div style={{ marginTop: '0.25rem' }}>
                    {surcharge.legalNote}
                  </div>
                )}
              </div>
            )}
          </>
        )}

        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          paddingTop: '0.75rem',
          borderTop: '1px solid',
          fontWeight: '600',
          fontSize: '1.1rem'
        }}>
          <span>Total</span>
          <span>{formatCurrency(totalAmount, currency)}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Gets calculation details for display
 */
function getCalculationDetails(baseAmount: number, surchargeAmount: number): string {
  if (surchargeAmount === 0) {
    return 'No surcharge';
  }
  
  // Check if it's a percentage
  const percentage = (surchargeAmount / baseAmount) * 100;
  if (percentage > 0 && percentage < 10) {
    return `€${baseAmount.toFixed(2)} × ${(percentage / 100).toFixed(4)} = €${surchargeAmount.toFixed(2)}`;
  }
  
  // Otherwise it's a flat fee
  return `Flat fee: €${surchargeAmount.toFixed(2)}`;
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

