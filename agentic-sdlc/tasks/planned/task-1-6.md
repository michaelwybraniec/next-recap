# Task ID: 1.6
# Title: Configure environment variables
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 15min
# Epic: Epic 1

## Description
Setup environment variables for Stripe keys and configuration.

**Tasks**:
- Create `.env.local` file (add to `.gitignore`)
- Create `.env.example` file with placeholder values
- Add Stripe secret key variable: `STRIPE_SECRET_KEY`
- Add Stripe publishable key variable: `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- Configure Next.js to load environment variables
- Document required environment variables in README

**Verification**: Environment variables can be accessed in code, `.env.local` is gitignored

## Dependencies
- [ ] Task 1.1
- [ ] Task 1.3

## Testing Instructions
- Verify `.env.local` exists and is in `.gitignore`
- Check `.env.example` has all required variables
- Verify environment variables can be accessed in server components
- Verify `NEXT_PUBLIC_*` variables can be accessed in client components

## Notes
Required for Stripe integration

## Completed
[ ] Pending / [x] Completed

