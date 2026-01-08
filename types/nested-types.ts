/**
 * Utility types for deep nested data structure access
 * 
 * Provides type-safe access to deeply nested fields in complex data structures
 */

import type { PaymentMetadata } from './payment-metadata';

/**
 * Extracts all possible keys from a type, including nested keys
 * 
 * Example:
 * ```typescript
 * type Keys = DeepKeyOf<PaymentMetadata>;
 * // 'order' | 'metadata' | 'order.id' | 'order.amount' | 'order.surcharge.amount' | ...
 * ```
 */
export type DeepKeyOf<T> = T extends object
  ? {
      [K in keyof T]: K extends string
        ? T[K] extends object
          ? K | `${K}.${DeepKeyOf<T[K]>}`
          : K
        : never;
    }[keyof T]
  : never;

/**
 * Gets the type of a value at a deep nested path
 * 
 * Example:
 * ```typescript
 * type AmountType = DeepValueOf<PaymentMetadata, 'order.surcharge.amount'>;
 * // number
 * ```
 */
export type DeepValueOf<T, K extends string> = K extends `${infer Key}.${infer Rest}`
  ? Key extends keyof T
    ? T[Key] extends object
      ? DeepValueOf<T[Key], Rest>
      : never
    : never
  : K extends keyof T
    ? T[K]
    : never;

/**
 * Field path type for accessing nested fields
 * 
 * Automatically generates all possible paths from a type
 */
export type FieldPath<T = PaymentMetadata> = DeepKeyOf<T> & string;

/**
 * Type-safe field path extractor
 * 
 * Ensures that only valid paths can be used
 */
export type ValidFieldPath<T> = FieldPath<T>;

/**
 * Utility type to get nested object type at a path
 */
export type NestedTypeAt<T, P extends string> = P extends `${infer K}.${infer Rest}`
  ? K extends keyof T
    ? T[K] extends object
      ? NestedTypeAt<T[K], Rest>
      : never
    : never
  : P extends keyof T
    ? T[P]
    : never;

/**
 * Makes all nested properties optional
 */
export type DeepPartial<T> = T extends object
  ? {
      [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
    }
  : T;

/**
 * Makes all nested properties required
 */
export type DeepRequired<T> = T extends object
  ? {
      [P in keyof T]-?: T[P] extends object ? DeepRequired<T[P]> : T[P];
    }
  : T;

/**
 * Extracts the type of a nested field by path
 * 
 * Example:
 * ```typescript
 * type SurchargeAmount = PathValue<PaymentMetadata, 'order.surcharge.amount'>;
 * // number
 * ```
 */
export type PathValue<T, P extends FieldPath<T>> = DeepValueOf<T, P>;

/**
 * Type guard for checking if a path exists in a type
 */
export type IsValidPath<T, P extends string> = P extends FieldPath<T> ? true : false;

/**
 * Helper type to get all paths of a specific depth
 */
export type PathsOfDepth<T, D extends number, Current extends number = 0> = Current extends D
  ? FieldPath<T>
  : Current extends keyof T
    ? T[Current] extends object
      ? PathsOfDepth<T[Current], D, 1>
      : never
    : never;

/**
 * Type for field path segments
 */
export type PathSegment<T extends string> = T extends `${infer First}.${infer Rest}`
  ? First | PathSegment<Rest>
  : T;

/**
 * Re-export PaymentMetadata for convenience
 */
export type { PaymentMetadata } from './payment-metadata';

