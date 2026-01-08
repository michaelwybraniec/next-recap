# Task ID: 5.4
# Title: Add payment method selector
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 45min
# Epic: Epic 5

## Description
Create payment method selector component for choosing payment method.

**Tasks**:
- Create `components/checkout/PaymentMethodSelector.tsx` component
- Create radio buttons or buttons for payment methods:
  - Credit Card
  - Debit Card
  - PayPal
  - Cash
  - Transfer (SEPA)
- Display payment method icons/logos if available
- Handle selection and update parent state
- Use TypeScript types for PaymentMethod
- Show which methods have surcharges (visual indicator)
- Make it accessible

**Verification**: Payment method can be selected, selection updates state, visual indicators work

## Dependencies
- [ ] Task 5.1
- [ ] Task 2.1

## Testing Instructions
- Test selecting different payment methods
- Verify state updates correctly
- Check visual indicators for surcharges
- Test accessibility
- Verify TypeScript types are correct

## Notes
Required for payment method-based surcharge calculation

## Completed
[ ] Pending / [x] Completed

