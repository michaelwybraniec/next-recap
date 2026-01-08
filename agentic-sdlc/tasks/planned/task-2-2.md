# Task ID: 2.2
# Title: Implement getCountryRule() function (EU restrictions)
# Status: [x] Completed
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

## Security Review
Legal compliance is critical. Incorrect EU rule implementation could violate PSD2 regulations.

## Risk Assessment
Incorrect EU restriction logic could lead to legal compliance issues or incorrect surcharge application.

## Acceptance Criteria
- [x] `lib/surcharge/country-rules.ts` file exists
- [x] `EU_COUNTRIES` constant includes all 8 EU countries: `['FR', 'DE', 'ES', 'IT', 'NL', 'BE', 'FI', 'PT']`
- [x] `getCountryRule()` function is implemented
- [x] Function returns `allowSurcharge: false` for EU countries
- [x] Function returns `allowSurcharge: true` for non-EU countries
- [x] Legal notes are appropriate for each case
- [x] Invalid country codes are handled gracefully
- [x] JSDoc comments explain EU PSD2 compliance
- [x] TypeScript types are correct

## Definition of Done
- [x] Country rules file created
- [x] EU countries constant defined
- [x] `getCountryRule()` function implemented
- [x] EU restrictions correctly enforced
- [x] Edge cases handled
- [x] Documentation added (JSDoc)
- [x] All acceptance criteria met
- [x] Legal compliance verified

## Measurable Outcomes
- **Verification Criteria**: Function returns correct rules for EU/non-EU, handles invalid codes, 0 TypeScript errors
- **Quantitative Metrics**: 100% accuracy for EU country detection, 0 false positives/negatives
- **Completion Indicators**: Function implemented, EU countries defined, legal notes included
- **Observable Outcomes**: Correct surcharge rules returned based on country code
- **Quality Attributes**: Legal compliance maintained, proper error handling

## Notes
Reference: `../docs/surcharge-eur.md` lines 78-87

## Strengths
Ensures legal compliance with EU PSD2 regulations for payment surcharges

## Completed
[x] Completed

