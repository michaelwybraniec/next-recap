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

## Notes
Reference: `../docs/surcharge-eur.md` lines 89-138

## Completed
[ ] Pending / [x] Completed

