# Task ID: 5.3
# Title: Add country selector component
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 45min
# Epic: Epic 5

## Description
Create country selector dropdown component for selecting customer country.

**Tasks**:
- Create `components/checkout/CountrySelector.tsx` component
- Create dropdown/select with country options
- Include major countries: EU countries (FR, DE, ES, IT, etc.), US, AU, CA, etc.
- Use proper country codes (ISO 3166-1 alpha-2)
- Add country flags or names for better UX
- Handle selection and update parent state
- Use TypeScript types for country codes
- Make it accessible (keyboard navigation, ARIA labels)

**Verification**: Country can be selected, selection updates state, proper country codes are used

## Dependencies
- [ ] Task 5.1
- [ ] Task 2.1

## Testing Instructions
- Test selecting different countries
- Verify country code is correct
- Test keyboard navigation
- Check accessibility
- Verify state updates correctly

## Security Review
No security concerns. Country selection is user input only.

## Risk Assessment
Incorrect country codes could lead to wrong surcharge calculations.

## Acceptance Criteria
- [ ] `components/checkout/CountrySelector.tsx` component exists
- [ ] Dropdown/select with country options implemented
- [ ] Major countries included: EU countries (FR, DE, ES, IT, etc.), US, AU, CA, etc.
- [ ] Country codes use ISO 3166-1 alpha-2 format
- [ ] Country flags or names displayed for better UX
- [ ] Selection updates parent state correctly
- [ ] TypeScript types used for country codes
- [ ] Accessible (keyboard navigation, ARIA labels)
- [ ] Component handles selection events correctly

## Definition of Done
- [ ] Country selector component created
- [ ] Country options implemented
- [ ] Proper country codes used
- [ ] State updates correctly
- [ ] Accessibility implemented
- [ ] TypeScript types correct
- [ ] All acceptance criteria met

## Measurable Outcomes
- **Verification Criteria**: Countries selectable, codes correct, state updates, accessible, 0 selection errors
- **Completion Indicators**: Country selector component functional with proper country codes
- **Observable Outcomes**: Users can select countries, selection updates surcharge calculation
- **Quality Attributes**: Accessible dropdown, proper country code handling, good UX

## Notes
Required for country-based surcharge calculation

## Strengths
Enables country-based surcharge calculation with proper country code handling

## Completed
[ ] Pending / [x] Completed

