# Task ID: 2.3
# Title: Implement calculateSurcharge() function (all payment methods)
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 1h
# Epic: Epic 2

## Description
Implement main surcharge calculation function supporting all payment methods from the EUR guide.

**Tasks**:
- Create `lib/surcharge/calculator.ts` file
- Implement `calculateSurcharge(amountEUR: number, method: PaymentMethod, countryCode: CountryCode): SurchargeResult` function
- Support payment methods:
  - `credit_card`: 2.5% fee (banned in EU)
  - `debit_card`: 1% fee (banned in EU)
  - `paypal`: €0.35 flat fee
  - `cash`: €5 fee for amounts > €1000
  - `transfer`: No surcharge
- Use `getCountryRule()` to check legal restrictions
- Calculate percentage fees: `amountEUR * percentage`
- Calculate flat fees: fixed amount
- Handle conditional fees (cash > €1000)
- Return properly formatted result with label and legal note
- Round amounts to 2 decimal places

**Verification**: All payment methods calculate correctly, EU restrictions are enforced, edge cases handled

## Dependencies
- [ ] Task 2.1
- [ ] Task 2.2

## Testing Instructions
- Test credit card: €100 in EU (should be 0 due to ban), €100 in US (should be €2.50)
- Test debit card: €100 in EU (should be 0), €100 in US (should be €1.00)
- Test PayPal: €100 anywhere (should be €0.35)
- Test cash: €500 (should be 0), €1500 (should be €5)
- Test transfer: any amount (should be 0)
- Verify rounding to 2 decimal places

## Security Review
Financial calculations must be accurate. Incorrect surcharge calculation could lead to financial discrepancies.

## Risk Assessment
Calculation errors could result in incorrect charges to customers or revenue loss. Edge cases must be thoroughly tested.

## Acceptance Criteria
- [ ] `lib/surcharge/calculator.ts` file exists
- [ ] `calculateSurcharge()` function is implemented with correct signature
- [ ] Credit card surcharge: 2.5% (banned in EU)
- [ ] Debit card surcharge: 1% (banned in EU)
- [ ] PayPal surcharge: €0.35 flat fee
- [ ] Cash surcharge: €5 for amounts > €1000
- [ ] Transfer surcharge: €0 (no surcharge)
- [ ] EU restrictions are enforced via `getCountryRule()`
- [ ] Percentage fees calculated correctly
- [ ] Flat fees applied correctly
- [ ] Conditional fees (cash threshold) work correctly
- [ ] Amounts rounded to 2 decimal places
- [ ] All payment methods return proper labels
- [ ] Legal notes included in results

## Definition of Done
- [ ] Calculator function implemented
- [ ] All 5 payment methods supported
- [ ] EU restrictions enforced
- [ ] Percentage, flat, and conditional fees work
- [ ] Rounding to 2 decimal places implemented
- [ ] Edge cases handled
- [ ] All acceptance criteria met
- [ ] Function matches reference implementation

## Measurable Outcomes
- **Verification Criteria**: All payment methods calculate correctly, EU restrictions enforced, rounding works, 0 calculation errors
- **Quantitative Metrics**: 100% accuracy for all payment methods, correct rounding to 2 decimals
- **Completion Indicators**: Function implemented, all payment methods supported, EU compliance verified
- **Observable Outcomes**: Correct surcharge amounts returned for all scenarios
- **Quality Attributes**: Accurate financial calculations, legal compliance, proper error handling

## Notes
Reference: `../docs/surcharge-eur.md` lines 89-138

## Strengths
Core business logic for surcharge calculation. Ensures accurate and legally compliant fee calculation.

## Completed
[ ] Pending / [x] Completed

