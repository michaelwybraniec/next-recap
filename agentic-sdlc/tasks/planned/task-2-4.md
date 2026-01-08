# Task ID: 2.4
# Title: Create country rule constants/data structure
# Status: [ ] Pending
# Priority: medium
# Owner: Dev Team
# Estimated Effort: 30min
# Epic: Epic 2

## Description
Create efficient data structure for storing country rules and payment method configurations.

**Tasks**:
- Create `lib/surcharge/config.ts` file
- Define `EU_COUNTRIES` constant (can be moved from task 2.2)
- Define `PAYMENT_METHOD_CONFIG` constant with fee structures:
  ```typescript
  const PAYMENT_METHOD_CONFIG = {
    credit_card: { type: 'percentage', rate: 0.025, label: 'Credit Card Fee (2.5%)' },
    debit_card: { type: 'percentage', rate: 0.01, label: 'Debit Card Fee (1%)' },
    paypal: { type: 'flat', amount: 0.35, label: 'PayPal Processing Fee (€0.35)' },
    cash: { type: 'conditional', threshold: 1000, amount: 5, label: 'Large Cash Fee (€5)' },
    transfer: { type: 'none', label: 'No Surcharge (SEPA Transfer)' }
  }
  ```
- Use efficient data structure (Map or object) for O(1) lookups
- Export configuration for use in calculator

**Verification**: Configuration is type-safe, lookups are efficient, all payment methods are configured

## Dependencies
- [ ] Task 2.1

## Testing Instructions
- Verify all payment methods have configuration
- Check data structure allows efficient lookups
- Verify TypeScript types are correct
- Test that configuration can be imported and used

## Security Review
No security concerns. Configuration data is static and type-safe.

## Risk Assessment
Inefficient data structure could impact performance. Ensure O(1) lookup complexity.

## Acceptance Criteria
- [ ] `lib/surcharge/config.ts` file exists
- [ ] `EU_COUNTRIES` constant is defined (or moved from task 2.2)
- [ ] `PAYMENT_METHOD_CONFIG` constant is defined
- [ ] All 5 payment methods have configuration entries
- [ ] Configuration includes: type, rate/amount, label for each method
- [ ] Data structure supports O(1) lookups (Map or object)
- [ ] Configuration is type-safe
- [ ] Configuration can be imported and used in calculator

## Definition of Done
- [ ] Configuration file created
- [ ] All payment methods configured
- [ ] Efficient data structure used
- [ ] TypeScript types are correct
- [ ] Configuration is exportable
- [ ] All acceptance criteria met

## Measurable Outcomes
- **Verification Criteria**: All methods configured, efficient lookups, type-safe, 0 TypeScript errors
- **Quantitative Metrics**: O(1) lookup performance, 5 payment methods configured
- **Completion Indicators**: Configuration file created with all payment method configs
- **Observable Outcomes**: Configuration can be imported and used efficiently
- **Quality Attributes**: Efficient data structure, type safety, maintainable configuration

## Notes
Prepares for efficient data structure work in Epic 3

## Strengths
Provides centralized, efficient configuration for payment method surcharges

## Completed
[ ] Pending / [x] Completed

