# User Stories & Testing Guide

## Overview
This document provides user stories and testing scenarios to verify the payment application works correctly.

---

## User Story 1: Calculate Surcharge for Non-EU Country with Credit Card

**As a** customer from the United States  
**I want to** see the surcharge fee calculated when I select Credit Card  
**So that** I know the total amount I'll be charged

### Acceptance Criteria
- [ ] User can enter an amount (e.g., €100)
- [ ] User can select "United States (US)" as country
- [ ] User can select "Credit Card" as payment method
- [ ] Fee breakdown shows:
  - Base Amount: €100.00
  - Credit Card Fee (2.5%): €2.50
  - Total: €102.50
- [ ] Calculation updates in real-time when inputs change

### Test Steps
1. Navigate to http://localhost:3000/checkout
2. Enter amount: `100`
3. Select country: `United States (US)`
4. Select payment method: `Credit Card`
5. Verify fee breakdown shows €2.50 surcharge
6. Verify total is €102.50

---

## User Story 2: EU Country Restriction - Credit Card Surcharge Banned

**As a** customer from France  
**I want to** see that no surcharge is applied for credit cards  
**So that** I understand EU PSD2 regulations protect me

### Acceptance Criteria
- [ ] User can select "France (FR)" as country
- [ ] User can select "Credit Card" as payment method
- [ ] Fee breakdown shows:
  - Base Amount: €100.00
  - No surcharge (legal restriction): €0.00
  - Legal note: "Surcharge banned under EU PSD2 for consumer cards"
  - Total: €100.00
- [ ] Legal note is prominently displayed

### Test Steps
1. Navigate to http://localhost:3000/checkout
2. Enter amount: `100`
3. Select country: `France (FR)`
4. Select payment method: `Credit Card`
5. Verify surcharge is €0.00
6. Verify legal note appears: "Surcharge banned under EU PSD2 for consumer cards"
7. Verify total is €100.00

### EU Countries to Test
- France (FR)
- Germany (DE)
- Spain (ES)
- Italy (IT)
- Netherlands (NL)
- Belgium (BE)
- Finland (FI)
- Portugal (PT)

---

## User Story 3: PayPal Payment with Flat Fee

**As a** customer  
**I want to** see a flat €0.35 fee for PayPal payments  
**So that** I know the exact surcharge amount

### Acceptance Criteria
- [ ] User can select "PayPal" as payment method
- [ ] Fee breakdown shows:
  - Base Amount: €100.00
  - PayPal Processing Fee (€0.35): €0.35
  - Total: €100.35
- [ ] Fee is the same regardless of amount (for amounts > €0)

### Test Steps
1. Navigate to http://localhost:3000/checkout
2. Enter amount: `100`
3. Select any country (e.g., `United States (US)`)
4. Select payment method: `PayPal`
5. Verify surcharge is €0.35
6. Verify total is €100.35
7. Change amount to `50` and verify surcharge remains €0.35

---

## User Story 4: Cash Payment - Large Amount Surcharge

**As a** customer paying with cash  
**I want to** see a €5 surcharge for amounts over €1000  
**So that** I understand the fee structure

### Acceptance Criteria
- [ ] For amounts ≤ €1000: No surcharge
- [ ] For amounts > €1000: €5 surcharge
- [ ] Fee breakdown clearly shows the surcharge condition

### Test Steps - Small Amount (No Surcharge)
1. Navigate to http://localhost:3000/checkout
2. Enter amount: `500`
3. Select any country
4. Select payment method: `Cash`
5. Verify surcharge is €0.00
6. Verify total is €500.00

### Test Steps - Large Amount (With Surcharge)
1. Navigate to http://localhost:3000/checkout
2. Enter amount: `1500`
3. Select any country
4. Select payment method: `Cash`
5. Verify surcharge is €5.00
6. Verify total is €1505.00

---

## User Story 5: Bank Transfer - No Surcharge

**As a** customer  
**I want to** see no surcharge for bank transfers  
**So that** I can choose the most cost-effective payment method

### Acceptance Criteria
- [ ] User can select "Bank Transfer" as payment method
- [ ] Fee breakdown shows:
  - Base Amount: €100.00
  - No Surcharge (SEPA Transfer): €0.00
  - Total: €100.00
- [ ] No surcharge regardless of amount or country

### Test Steps
1. Navigate to http://localhost:3000/checkout
2. Enter amount: `100`
3. Select any country
4. Select payment method: `Bank Transfer`
5. Verify surcharge is €0.00
6. Verify total is €100.00

---

## User Story 6: Real-Time Surcharge Calculation

**As a** customer  
**I want to** see the surcharge update instantly when I change inputs  
**So that** I can quickly compare different payment options

### Acceptance Criteria
- [ ] Changing amount updates surcharge immediately
- [ ] Changing country updates surcharge immediately
- [ ] Changing payment method updates surcharge immediately
- [ ] No page refresh or delay in calculation
- [ ] Calculation is accurate for all combinations

### Test Steps
1. Navigate to http://localhost:3000/checkout
2. Enter amount: `100`
3. Select country: `United States (US)`
4. Select payment method: `Credit Card`
5. Verify surcharge is €2.50
6. Change payment method to `Debit Card`
7. Verify surcharge updates to €1.00 immediately
8. Change country to `France (FR)`
9. Verify surcharge updates to €0.00 (EU restriction)
10. Change amount to `200`
11. Verify surcharge updates proportionally

---

## User Story 7: Debit Card Surcharge Calculation

**As a** customer  
**I want to** see a 1% surcharge for debit cards (non-EU)  
**So that** I know the fee structure

### Acceptance Criteria
- [ ] Non-EU countries: 1% surcharge
- [ ] EU countries: No surcharge (banned)
- [ ] Calculation is accurate

### Test Steps - Non-EU
1. Navigate to http://localhost:3000/checkout
2. Enter amount: `100`
3. Select country: `United States (US)`
4. Select payment method: `Debit Card`
5. Verify surcharge is €1.00 (1% of €100)
6. Verify total is €101.00

### Test Steps - EU
1. Navigate to http://localhost:3000/checkout
2. Enter amount: `100`
3. Select country: `Germany (DE)`
4. Select payment method: `Debit Card`
5. Verify surcharge is €0.00
6. Verify legal note appears

---

## User Story 8: Form Validation and Error States

**As a** customer  
**I want to** see clear validation and error messages  
**So that** I know what information is required

### Acceptance Criteria
- [ ] Pay button is disabled until all fields are filled
- [ ] Required fields are marked with asterisk (*)
- [ ] Error messages are user-friendly
- [ ] Form prevents submission with invalid data

### Test Steps
1. Navigate to http://localhost:3000/checkout
2. Verify "Pay Now" button is disabled
3. Enter amount only - button remains disabled
4. Select country - button remains disabled
5. Select payment method - button becomes enabled
6. Clear amount - button becomes disabled
7. Enter invalid amount (e.g., `-10`) - form validation prevents it

---

## User Story 9: Loading State During Payment

**As a** customer  
**I want to** see a loading indicator when processing payment  
**So that** I know the system is working

### Acceptance Criteria
- [ ] Loading spinner appears when "Pay Now" is clicked
- [ ] Button shows "Processing..." text
- [ ] Button is disabled during processing
- [ ] Loading state is visually clear

### Test Steps
1. Navigate to http://localhost:3000/checkout
2. Fill in all required fields
3. Click "Pay Now" button
4. Verify loading spinner appears
5. Verify button text changes to "Processing..."
6. Verify button is disabled

---

## User Story 10: Error Handling

**As a** customer  
**I want to** see clear error messages if payment fails  
**So that** I can understand what went wrong

### Acceptance Criteria
- [ ] Error messages are displayed prominently
- [ ] Error messages are user-friendly (no technical jargon)
- [ ] Error messages are accessible (ARIA labels)
- [ ] User can retry after error

### Test Steps
1. Navigate to http://localhost:3000/checkout
2. Fill in all required fields
3. Click "Pay Now" button
4. If error occurs, verify error message appears
5. Verify error message is clear and actionable
6. Verify form remains usable after error

---

## Quick Test Checklist

### Basic Functionality
- [ ] Page loads at http://localhost:3000/checkout
- [ ] All form fields are visible and functional
- [ ] Country dropdown has multiple options
- [ ] Payment method dropdown has 5 options
- [ ] Fee breakdown section is visible

### Surcharge Calculations
- [ ] US + Credit Card = 2.5% surcharge
- [ ] US + Debit Card = 1% surcharge
- [ ] EU + Credit Card = €0 (banned)
- [ ] EU + Debit Card = €0 (banned)
- [ ] Any country + PayPal = €0.35
- [ ] Any country + Cash (≤€1000) = €0
- [ ] Any country + Cash (>€1000) = €5
- [ ] Any country + Transfer = €0

### Real-Time Updates
- [ ] Changing amount updates surcharge
- [ ] Changing country updates surcharge
- [ ] Changing payment method updates surcharge
- [ ] No delay or lag in updates

### UI/UX
- [ ] Layout is clean and modern
- [ ] Responsive design works on different screen sizes
- [ ] Loading states work correctly
- [ ] Error states work correctly
- [ ] Form validation works correctly

---

## Expected Results Summary

| Country | Payment Method | Amount | Expected Surcharge | Total |
|---------|---------------|--------|-------------------|-------|
| US | Credit Card | €100 | €2.50 (2.5%) | €102.50 |
| US | Debit Card | €100 | €1.00 (1%) | €101.00 |
| FR | Credit Card | €100 | €0.00 (banned) | €100.00 |
| FR | Debit Card | €100 | €0.00 (banned) | €100.00 |
| Any | PayPal | €100 | €0.35 (flat) | €100.35 |
| Any | Cash | €500 | €0.00 | €500.00 |
| Any | Cash | €1500 | €5.00 (flat) | €1505.00 |
| Any | Transfer | €100 | €0.00 | €100.00 |

---

## Troubleshooting

### If surcharge doesn't update:
- Check browser console for errors
- Verify all fields are filled
- Try refreshing the page

### If calculations seem wrong:
- Verify country code is correct (ISO 3166-1 alpha-2)
- Verify payment method matches exactly
- Check that amount is a valid number

### If page doesn't load:
- Verify dev server is running: `npm run dev`
- Check terminal for errors
- Verify port 3000 is not in use

