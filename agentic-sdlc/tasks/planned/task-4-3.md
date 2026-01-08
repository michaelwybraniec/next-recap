# Task ID: 4.3
# Title: Implement payment confirmation handler
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 1h
# Epic: Epic 4

## Description
Implement API endpoint to confirm Stripe payment and handle webhooks.

**Tasks**:
- Create `app/api/payments/confirm/route.ts` handler
- Accept payment intent ID from request
- Confirm payment with Stripe:
  ```typescript
  const paymentIntent = await stripe.paymentIntents.confirm(paymentIntentId);
  ```
- Store payment metadata using efficient data structures from Epic 3
- Handle payment status (succeeded, requires_action, etc.)
- Return payment status to frontend
- Create webhook handler for Stripe events (optional but recommended)
- Handle `payment_intent.succeeded` event

**Verification**: Payments can be confirmed, status is returned correctly, metadata is stored

## Dependencies
- [ ] Task 4.1
- [ ] Task 4.2
- [ ] Task 3.4

## Testing Instructions
- Test confirming a payment intent
- Verify payment status is correct
- Check metadata is stored properly
- Test webhook handling (if implemented)
- Test error cases (failed payment, etc.)

## Notes
Completes payment flow

## Completed
[ ] Pending / [x] Completed

