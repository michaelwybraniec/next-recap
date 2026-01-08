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

## Security Review
No security concerns. Calculation is client-side only for display purposes.

## Risk Assessment
Performance issues could impact user experience. Ensure calculations are optimized.

## Acceptance Criteria
- [ ] `hooks/useSurchargeCalculation.ts` custom hook exists
- [ ] Hook accepts: amount, payment method, country code as inputs
- [ ] Hook calls `calculateSurcharge()` function
- [ ] Hook returns surcharge result
- [ ] Hook handles loading states
- [ ] Hook integrated into checkout page
- [ ] Fee breakdown updates in real-time as inputs change
- [ ] React best practices used (useMemo for calculations, debounce if needed)
- [ ] Edge cases handled (invalid inputs, etc.)
- [ ] Loading state displayed while calculating
- [ ] Performance is good (no lag on rapid changes)

## Definition of Done
- [ ] Custom hook created
- [ ] Real-time calculation implemented
- [ ] Performance optimized (useMemo, debounce if needed)
- [ ] Loading states handled
- [ ] Edge cases handled
- [ ] Integrated into checkout page
- [ ] All acceptance criteria met

## Measurable Outcomes
- **Verification Criteria**: Real-time updates work, calculations accurate, performance good, loading states work, 0 calculation errors
- **Quantitative Metrics**: Update time < 100ms, 100% calculation accuracy
- **Completion Indicators**: Real-time surcharge calculation functional
- **Observable Outcomes**: Surcharge updates instantly as user changes inputs
- **Quality Attributes**: Fast real-time updates, accurate calculations, smooth UX

## Notes
Core functionality for real-time fee display

## Strengths
Provides real-time fee calculation for transparent, responsive user experience

## Completed
[ ] Pending / [x] Completed

