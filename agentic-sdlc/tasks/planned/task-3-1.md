# Task ID: 3.1
# Title: Design data structure for payment metadata (deep nested)
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 1h
# Epic: Epic 3

## Description
Design efficient data structure for storing payment metadata with deep nested fields (order data, surcharge details, customer info, etc.).

**Tasks**:
- Create `types/payment-metadata.ts` file
- Design nested structure for payment order:
  ```typescript
  interface PaymentMetadata {
    order: {
      id: string;
      amount: number;
      currency: string;
      surcharge: {
        amount: number;
        method: PaymentMethod;
        countryCode: CountryCode;
        calculation: SurchargeResult;
        timestamp: Date;
      };
      customer: {
        id?: string;
        country: CountryCode;
        // ... nested customer data
      };
      items: Array<{
        id: string;
        // ... nested item data
      }>;
    };
    metadata: {
      // ... additional nested metadata
    };
  }
  ```
- Consider using Map/Set for efficient lookups where appropriate
- Document memory considerations
- Use TypeScript interfaces for type safety

**Verification**: Structure is type-safe, supports deep nesting, efficient for access patterns

## Dependencies
- [ ] Task 2.1
- [ ] Task 1.5

## Testing Instructions
- Verify TypeScript types compile correctly
- Check structure supports required nesting depth
- Verify structure is efficient for common access patterns
- Document design decisions

## Notes
Demonstrates system design skills for complex nested data

## Completed
[ ] Pending / [x] Completed

