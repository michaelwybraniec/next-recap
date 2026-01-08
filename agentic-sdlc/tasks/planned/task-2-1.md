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

## Security Review
No security concerns. Type definitions are compile-time only.

## Risk Assessment
Incorrect type definitions could cause runtime errors or incorrect calculations.

## Acceptance Criteria
- [ ] `types/surcharge.ts` file exists
- [ ] `PaymentMethod` type is defined with all 5 payment methods
- [ ] `CountryCode` type is defined
- [ ] `CountryRule` interface is defined with `allowSurcharge` and `legalNote` fields
- [ ] `SurchargeResult` interface is defined with `amount`, `label`, `legalNote`, and `applied` fields
- [ ] All types are exported
- [ ] `npm run build` succeeds with no TypeScript errors
- [ ] Types can be imported in other modules

## Definition of Done
- [ ] Type definitions file created
- [ ] All required types and interfaces defined
- [ ] Types are properly exported
- [ ] TypeScript compilation succeeds
- [ ] Types can be imported and used
- [ ] All acceptance criteria met

## Measurable Outcomes
- **Verification Criteria**: File exists, types defined, exports work, 0 TypeScript errors
- **Completion Indicators**: `types/surcharge.ts` created with all required types
- **Observable Outcomes**: Types can be imported and used throughout the codebase
- **Quality Attributes**: Type-safe surcharge system foundation, proper TypeScript types

## Notes
Foundation for type-safe surcharge calculation

## Strengths
Establishes type safety foundation for entire surcharge calculation system

## Completed
[ ] Pending / [x] Completed

