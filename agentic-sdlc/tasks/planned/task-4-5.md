# Task ID: 4.5
# Title: Integrate surcharge calculation with Stripe
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 30min
# Epic: Epic 4

## Description
Ensure surcharge calculation is properly integrated throughout Stripe payment flow.

**Tasks**:
- Verify surcharge is calculated before creating payment intent
- Ensure surcharge metadata is stored with payment intent
- Update payment confirmation to include surcharge in stored data
- Create helper function to get surcharge from payment intent metadata
- Test end-to-end flow with surcharge calculation
- Ensure surcharge is displayed correctly in UI (preparation for Epic 5)

**Verification**: Surcharge is calculated and stored correctly throughout payment flow

## Dependencies
- [ ] Task 4.2
- [ ] Task 4.3
- [ ] Task 2.3

## Testing Instructions
- Test payment flow with surcharge
- Verify surcharge is in payment intent metadata
- Check surcharge is stored after payment confirmation
- Test with different payment methods and countries
- Verify surcharge calculation is accurate

## Notes
Final integration step for Stripe + surcharge

## Completed
[ ] Pending / [x] Completed

