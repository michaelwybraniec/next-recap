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

## Notes
Prepares for efficient data structure work in Epic 3

## Completed
[ ] Pending / [x] Completed

