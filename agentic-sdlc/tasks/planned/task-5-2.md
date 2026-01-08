# Task ID: 5.2
# Title: Build fee breakdown display component
# Status: [x] Completed
# Priority: high
# Owner: Dev Team
# Estimated Effort: 1h
# Epic: Epic 5

## Description
Create component to display transparent fee breakdown showing base amount, surcharge, and total.

**Tasks**:
- Create `components/checkout/FeeBreakdown.tsx` component
- Display breakdown:
  - Base amount: €X.XX
  - Surcharge fee: €X.XX (with label, e.g., "Credit Card Fee (2.5%)")
  - Legal note (if applicable, e.g., "Surcharge banned under EU PSD2")
  - Total: €X.XX
- Style with clear visual hierarchy
- Show/hide surcharge based on whether it's applied
- Display legal notes prominently when surcharge is banned
- Use proper TypeScript types for props
- Make it accessible

**Verification**: Fee breakdown displays correctly, all information is clear and transparent

## Dependencies
- [ ] Task 5.1
- [ ] Task 2.3

## Testing Instructions
- Test with different surcharge amounts
- Test with EU countries (should show legal note)
- Test with no surcharge (transfer method)
- Verify formatting is correct (€ symbol, 2 decimal places)
- Check accessibility (screen readers, etc.)

## Security Review
No security concerns. Display component only. Ensure financial amounts are formatted correctly.

## Risk Assessment
Incorrect fee display could mislead users or violate transparency requirements.

## Acceptance Criteria
- [x] `components/FeeBreakdown.tsx` component exists
- [x] Base amount displayed: €X.XX format
- [x] Surcharge fee displayed with label (e.g., "Credit Card Fee (2.5%)")
- [x] Legal note displayed when surcharge is banned (EU PSD2)
- [x] Total amount displayed: €X.XX format
- [x] Clear visual hierarchy implemented
- [x] Surcharge shown/hidden based on whether it's applied
- [x] Legal notes displayed prominently when applicable
- [x] TypeScript types used for props
- [x] Component is accessible (proper semantic HTML)

## Definition of Done
- [x] Fee breakdown component created
- [x] All fee information displayed correctly
- [x] Visual hierarchy clear
- [x] Legal notes displayed appropriately
- [x] Accessibility implemented
- [x] TypeScript types correct
- [x] All acceptance criteria met

## Measurable Outcomes
- **Verification Criteria**: All fees displayed correctly, legal notes shown, formatting correct, accessible, 0 display errors
- **Completion Indicators**: Fee breakdown component created with all required information
- **Observable Outcomes**: Transparent fee breakdown visible, legal compliance information displayed
- **Quality Attributes**: Clear visual hierarchy, accessible design, accurate fee display

## Notes
Key component for transparency requirement

## Strengths
Ensures transparent fee display, meeting legal compliance and user trust requirements

## Completed
[x] Completed

