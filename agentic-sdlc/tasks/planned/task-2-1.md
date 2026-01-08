# Task ID: 2.1
# Title: Define TypeScript interfaces for surcharge types
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 30min
# Epic: Epic 2

## Description
Create TypeScript interfaces and types for surcharge calculation system.

**Tasks**:
- Create `types/surcharge.ts` file
- Define `PaymentMethod` type: `'credit_card' | 'debit_card' | 'paypal' | 'cash' | 'transfer'`
- Define `CountryCode` type (string union or use a library)
- Define `CountryRule` interface:
  ```typescript
  interface CountryRule {
    allowSurcharge: boolean;
    legalNote: string;
  }
  ```
- Define `SurchargeResult` interface:
  ```typescript
  interface SurchargeResult {
    amount: number;
    label: string;
    legalNote: string;
    applied: boolean;
  }
  ```
- Export all types for use in other modules

**Verification**: `npm run build` succeeds with no TypeScript errors, types are properly exported

## Dependencies
- [ ] Task 1.2
- [ ] Task 1.5

## Testing Instructions
- Verify `types/surcharge.ts` exists
- Check all interfaces are properly typed
- Verify types can be imported in other files
- Run TypeScript compiler to check for errors

## Notes
Foundation for type-safe surcharge calculation

## Completed
[ ] Pending / [x] Completed

