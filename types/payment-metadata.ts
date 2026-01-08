/**
 * Payment metadata types for deep nested payment data structures
 * 
 * This module defines efficient data structures for storing payment metadata
 * with deep nested fields, optimized for memory usage and access patterns.
 * 
 * Memory Considerations:
 * - Uses Map/Set for O(1) lookups where appropriate
 * - Nested structures are designed to minimize memory overhead
 * - Arrays are used for ordered data, Maps for keyed lookups
 */

import type { PaymentMethod, CountryCode, SurchargeResult } from './surcharge';

/**
 * Payment item within an order
 */
export interface PaymentItem {
  /** Unique item identifier */
  id: string;
  /** Item name or description */
  name: string;
  /** Item quantity */
  quantity: number;
  /** Item unit price in EUR */
  unitPrice: number;
  /** Item total price in EUR */
  totalPrice: number;
  /** Optional item metadata */
  metadata?: Record<string, unknown>;
}

/**
 * Customer information nested within payment order
 */
export interface PaymentCustomer {
  /** Optional customer ID */
  id?: string;
  /** Customer country code (ISO 3166-1 alpha-2) */
  country: CountryCode;
  /** Customer email */
  email?: string;
  /** Customer name */
  name?: string;
  /** Additional customer metadata */
  metadata?: Record<string, unknown>;
}

/**
 * Surcharge details nested within payment order
 */
export interface PaymentSurcharge {
  /** Surcharge amount in EUR */
  amount: number;
  /** Payment method used */
  method: PaymentMethod;
  /** Country code for surcharge calculation */
  countryCode: CountryCode;
  /** Full surcharge calculation result */
  calculation: SurchargeResult;
  /** Timestamp when surcharge was calculated */
  timestamp: Date;
}

/**
 * Order information with nested structures
 */
export interface PaymentOrder {
  /** Unique order identifier */
  id: string;
  /** Order amount in EUR (base amount before surcharge) */
  amount: number;
  /** Currency code (ISO 4217) */
  currency: string;
  /** Surcharge details (deep nested) */
  surcharge: PaymentSurcharge;
  /** Customer information (nested) */
  customer: PaymentCustomer;
  /** Array of order items (nested) */
  items: PaymentItem[];
  /** Order creation timestamp */
  createdAt: Date;
  /** Order status */
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
}

/**
 * Additional metadata for payment processing
 */
export interface PaymentProcessingMetadata {
  /** Stripe payment intent ID if applicable */
  stripePaymentIntentId?: string;
  /** Payment processing timestamp */
  processedAt?: Date;
  /** Processing errors if any */
  errors?: Array<{
    code: string;
    message: string;
    timestamp: Date;
  }>;
  /** Additional processing metadata */
  [key: string]: unknown;
}

/**
 * Complete payment metadata structure with deep nesting
 * 
 * Structure depth: 3+ levels
 * - PaymentMetadata (level 1)
 *   - order (level 2)
 *     - surcharge.calculation (level 3)
 *     - customer (level 2)
 *     - items[] (level 2)
 *   - metadata (level 2)
 * 
 * Access patterns optimized for:
 * - O(1) lookup by order ID
 * - Efficient iteration over items
 * - Fast access to nested surcharge details
 */
export interface PaymentMetadata {
  /** Order information with nested structures */
  order: PaymentOrder;
  /** Additional processing metadata */
  metadata: PaymentProcessingMetadata;
}

/**
 * Map structure for efficient order lookup by ID
 * Provides O(1) lookup time complexity
 */
export type PaymentMetadataMap = Map<string, PaymentMetadata>;

/**
 * Set structure for efficient order ID tracking
 * Provides O(1) membership testing
 */
export type OrderIdSet = Set<string>;

