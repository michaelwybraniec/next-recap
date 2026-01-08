# Epic ID: 2
# Title: Payment surcharge calculation engine (country-based rules from EUR guide)
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 6h

## Description
Payment surcharge calculation engine (country-based rules from EUR guide) - This epic focuses on implementing the surcharge calculator from `../docs/surcharge-eur.md` (lines 75-139), converting it to TypeScript with proper types. The calculator includes country-based rules, payment method support, and legal compliance checks.

## Dependencies
- [ ] Epic 1

## Tasks
- [ ] [Task 2.1: Define TypeScript interfaces for surcharge types](task-2-1.md)
- [ ] [Task 2.2: Implement getCountryRule() function (EU restrictions)](task-2-2.md)
- [ ] [Task 2.3: Implement calculateSurcharge() function (all payment methods)](task-2-3.md)
- [ ] [Task 2.4: Create country rule constants/data structure](task-2-4.md)
- [ ] [Task 2.5: Create unit tests for surcharge calculations](task-2-5.md)

## Testing Instructions
Verify that surcharge calculations are accurate for all payment methods and countries, EU restrictions are properly enforced, and all edge cases are handled.

## Notes
Epic 2 of 5: Payment surcharge calculation engine

## Completed
[ ] Pending / [x] Completed

