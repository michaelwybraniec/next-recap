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

## Notes
Required for country-based surcharge calculation

## Completed
[ ] Pending / [x] Completed

