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

## Notes
Core payment creation logic

## Completed
[ ] Pending / [x] Completed

