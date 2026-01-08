# Task ID: 2
# Title: Payment surcharge calculation engine (country-based rules from EUR guide)
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 6h

## Description
Payment surcharge calculation engine (country-based rules from EUR guide) - This phase focuses on achieving the project goals: Build a payment app with Stripe integration, Calculate payment surcharges (EUR) with country-specific rules, Demonstrate TypeScript skills (backend & frontend), Show system design with efficient data structures for loading/storing deep nested fields, Show memory-efficient algorithms, Focus on React and Next.js best practices, Keep it simple and readable (interview-ready). Technology stack: TypeScript (backend & frontend), React, Next.js, Stripe, Efficient data structures for system design.

**Implementation Reference:** This task should implement the JavaScript surcharge calculator from `../docs/surcharge-eur.md` (lines 75-139), converting it to TypeScript with proper types. The calculator includes:
- `getCountryRule(countryCode)` function for EU/regional legal restrictions
- `calculateSurcharge(amountEUR, method, countryCode)` function with support for:
  - Credit cards (2.5% fee, banned in EU)
  - Debit cards (1% fee, banned in EU)
  - PayPal (€0.35 flat fee)
  - Cash (€5 fee for amounts > €1000)
  - Transfer (no surcharge)

**Data Structure Requirements:** Use efficient data structures for storing country rules, payment method configurations, and nested surcharge metadata. This will be expanded in Task 3.

## Dependencies
- [ ] Task ID: 1

## Testing Instructions
Verify that this phase meets the requirements and contributes to the success criteria: Working payment flow, Accurate surcharge calculation based on country/payment method (following EUR guide), Clean, readable code demonstrating solid TypeScript/React skills, Simple implementation without over-engineering, Efficient handling of deep nested data structures, Interview-ready: can explain architecture and decisions clearly

## Security Review
Apply appropriate security measures for this phase

## Risk Assessment
Delays in this phase may impact overall project timeline

## Strengths
Essential for achieving project goals and success criteria

## Notes
Phase 2 of 5: Payment surcharge calculation engine (country-based rules from EUR guide)

## Sub-tasks
- [ ] Analyze requirements for this phase
- [ ] Implement core functionality
- [ ] Test and validate implementation
- [ ] Document phase completion

## Completed
[ ] Pending / [x] Completed