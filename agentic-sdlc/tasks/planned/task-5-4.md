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

## Security Review
No security concerns. Payment method selection is user input only.

## Risk Assessment
Incorrect payment method selection could lead to wrong surcharge calculations.

## Acceptance Criteria
- [ ] `components/checkout/PaymentMethodSelector.tsx` component exists
- [ ] Radio buttons or buttons for all 5 payment methods:
  - Credit Card
  - Debit Card
  - PayPal
  - Cash
  - Transfer (SEPA)
- [ ] Payment method icons/logos displayed (if available)
- [ ] Selection updates parent state correctly
- [ ] TypeScript types used for PaymentMethod
- [ ] Visual indicators show which methods have surcharges
- [ ] Component is accessible (keyboard navigation, ARIA labels)
- [ ] Component handles selection events correctly

## Definition of Done
- [ ] Payment method selector component created
- [ ] All 5 payment methods available
- [ ] Visual indicators implemented
- [ ] State updates correctly
- [ ] Accessibility implemented
- [ ] TypeScript types correct
- [ ] All acceptance criteria met

## Measurable Outcomes
- **Verification Criteria**: All methods selectable, state updates, visual indicators work, accessible, 0 selection errors
- **Completion Indicators**: Payment method selector functional with all methods
- **Observable Outcomes**: Users can select payment methods, selection updates surcharge calculation
- **Quality Attributes**: Accessible selection, clear visual indicators, proper state management

## Notes
Required for payment method-based surcharge calculation

## Strengths
Enables payment method-based surcharge calculation with clear user interface

## Completed
[ ] Pending / [x] Completed

