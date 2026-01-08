# Task ID: 2.2
# Title: Implement getCountryRule() function (EU restrictions)
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 45min
# Epic: Epic 2

## Description
Implement function to determine surcharge rules based on country code, following EU PSD2 regulations.

**Tasks**:
- Create `lib/surcharge/country-rules.ts` file
- Define EU_COUNTRIES constant array: `['FR', 'DE', 'ES', 'IT', 'NL', 'BE', 'FI', 'PT']`
- Implement `getCountryRule(countryCode: CountryCode): CountryRule` function
- Logic: Check if country is in EU_COUNTRIES, return `allowSurcharge: false` for EU countries
- Return appropriate `legalNote` based on country
- Add JSDoc comments explaining EU PSD2 compliance
- Handle edge cases (invalid country codes, etc.)

**Verification**: Function returns correct rules for EU and non-EU countries, TypeScript types are correct

## Dependencies
- [ ] Task 2.1

## Testing Instructions
- Test with EU country codes (FR, DE, ES) - should return `allowSurcharge: false`
- Test with non-EU country codes (US, AU, CA) - should return `allowSurcharge: true`
- Test with invalid country code - should handle gracefully
- Verify legal notes are appropriate

## Notes
Reference: `../docs/surcharge-eur.md` lines 78-87

## Completed
[ ] Pending / [x] Completed

