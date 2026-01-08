# Task ID: 5.5
# Title: Implement real-time surcharge calculation display
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 1h
# Epic: Epic 5

## Description
Implement real-time surcharge calculation that updates as user changes amount, country, or payment method.

**Tasks**:
- Create custom hook `hooks/useSurchargeCalculation.ts`
- Hook should:
  - Take amount, payment method, country code as inputs
  - Call `calculateSurcharge()` function
  - Return surcharge result
  - Handle loading states
- Integrate hook into checkout page
- Update fee breakdown in real-time as inputs change
- Use React best practices (useMemo for calculations, debounce if needed)
- Handle edge cases (invalid inputs, etc.)
- Show loading state while calculating

**Verification**: Surcharge updates in real-time, calculations are accurate, performance is good

## Dependencies
- [ ] Task 5.1
- [ ] Task 5.2
- [ ] Task 5.3
- [ ] Task 5.4
- [ ] Task 2.3

## Testing Instructions
- Test changing amount - surcharge should update
- Test changing country - surcharge should update (EU restrictions)
- Test changing payment method - surcharge should update
- Verify calculations are accurate
- Test performance (no lag on rapid changes)
- Test edge cases (€0, very large amounts)

## Notes
Core functionality for real-time fee display

## Completed
[ ] Pending / [x] Completed

