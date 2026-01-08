# Task ID: 4.2
# Title: Create payment intent with surcharge
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 1h
# Epic: Epic 4

## Description
Implement API endpoint to create Stripe payment intent with surcharge included in amount.

**Tasks**:
- Create `app/api/payments/create-intent/route.ts` handler
- Accept request body: `{ amount: number, currency: string, paymentMethod: PaymentMethod, countryCode: CountryCode }`
- Call `calculateSurcharge()` to get surcharge amount
- Calculate total amount: `baseAmount + surchargeAmount`
- Create Stripe PaymentIntent with total amount:
  ```typescript
  const paymentIntent = await stripe.paymentIntents.create({
    amount: totalAmountInCents,
    currency: 'eur',
    metadata: {
      baseAmount: baseAmount,
      surchargeAmount: surchargeAmount,
      paymentMethod: paymentMethod,
      countryCode: countryCode
    }
  });
  ```
- Return payment intent client secret to frontend
- Handle errors appropriately

**Verification**: Payment intent is created with correct amount including surcharge, metadata is stored

## Dependencies
- [ ] Task 4.1
- [ ] Task 2.3

## Testing Instructions
- Test creating payment intent with different amounts
- Verify surcharge is included in total
- Check metadata is stored correctly
- Test with different payment methods and countries
- Verify client secret is returned

## Security Review
**Critical**: Payment amounts must be accurate. Verify surcharge calculation is correct before creating payment intent. Ensure Stripe keys are secure.

## Risk Assessment
Incorrect surcharge calculation or amount handling could result in financial discrepancies or payment failures.

## Acceptance Criteria
- [ ] `app/api/payments/create-intent/route.ts` handler exists
- [ ] Request body accepts: amount, currency, paymentMethod, countryCode
- [ ] `calculateSurcharge()` is called to get surcharge amount
- [ ] Total amount calculated correctly: `baseAmount + surchargeAmount`
- [ ] Stripe PaymentIntent created with total amount in cents
- [ ] PaymentIntent metadata includes: baseAmount, surchargeAmount, paymentMethod, countryCode
- [ ] Client secret is returned to frontend
- [ ] Errors are handled appropriately
- [ ] Amount conversion to cents is correct

## Definition of Done
- [ ] Payment intent endpoint implemented
- [ ] Surcharge calculation integrated
- [ ] PaymentIntent created with correct amount
- [ ] Metadata stored correctly
- [ ] Client secret returned
- [ ] Error handling implemented
- [ ] All acceptance criteria met

## Measurable Outcomes
- **Verification Criteria**: PaymentIntent created, surcharge included, metadata stored, client secret returned, 0 calculation errors
- **Quantitative Metrics**: 100% accuracy in amount calculation, correct surcharge inclusion
- **Completion Indicators**: Endpoint functional, surcharge integrated, Stripe integration working
- **Observable Outcomes**: Payment intents created successfully with surcharge included
- **Quality Attributes**: Accurate financial calculations, secure payment processing, proper error handling

## Notes
Core payment creation logic

## Strengths
Core business logic for payment processing with accurate surcharge calculation

## Completed
[ ] Pending / [x] Completed

