# Task ID: 5.6
# Title: Add loading and error states
# Status: [ ] Pending
# Priority: medium
# Owner: Dev Team
# Estimated Effort: 45min
# Epic: Epic 5

## Description
Add loading states and error handling to checkout UI for better UX.

**Tasks**:
- Create `components/checkout/LoadingState.tsx` component
- Create `components/checkout/ErrorState.tsx` component
- Add loading state when:
  - Calculating surcharge (if async)
  - Creating payment intent
  - Confirming payment
- Add error states for:
  - Invalid amount input
  - Payment creation errors
  - Payment confirmation errors
  - Network errors
- Display user-friendly error messages
- Add retry functionality where appropriate
- Use proper TypeScript types for error states
- Make error messages accessible

**Verification**: Loading states display correctly, errors are handled gracefully, UX is smooth

## Dependencies
- [ ] Task 5.1
- [ ] Task 4.4

## Testing Instructions
- Test loading states appear correctly
- Test error states for various error types
- Verify error messages are user-friendly
- Test retry functionality
- Check accessibility of error messages
- Verify loading/error states don't break layout

## Notes
Polishes the UI for production-ready experience

## Completed
[ ] Pending / [x] Completed

