# Task ID: 2.5
# Title: Create unit tests for surcharge calculations
# Status: [ ] Pending
# Priority: medium
# Owner: Dev Team
# Estimated Effort: 1h
# Epic: Epic 2

## Description
Create comprehensive unit tests for surcharge calculation functions.

**Tasks**:
- Install testing framework (Jest or Vitest) if not already included
- Create `__tests__/surcharge/` directory
- Create test file for `getCountryRule()`:
  - Test EU countries return `allowSurcharge: false`
  - Test non-EU countries return `allowSurcharge: true`
  - Test invalid country codes
- Create test file for `calculateSurcharge()`:
  - Test each payment method
  - Test EU restrictions
  - Test edge cases (€0, very large amounts, exact thresholds)
  - Test rounding to 2 decimal places
- Run tests and ensure all pass
- Aim for high test coverage

**Verification**: All tests pass, good test coverage, edge cases are covered

## Dependencies
- [ ] Task 2.2
- [ ] Task 2.3

## Testing Instructions
- Run test suite: `npm test`
- Verify all tests pass
- Check test coverage report
- Ensure edge cases are tested

## Notes
Ensures calculation accuracy and reliability

## Completed
[ ] Pending / [x] Completed

