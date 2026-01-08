# Task ID: 3.2
# Title: Design data structure for surcharge rules hierarchy
# Status: [ ] Pending
# Priority: high
# Owner: Dev Team
# Estimated Effort: 1h
# Epic: Epic 3

## Description
Design efficient hierarchical data structure for surcharge rules (country → payment method → fee structure).

**Tasks**:
- Create `lib/surcharge/rules-hierarchy.ts` file
- Design hierarchical structure:
  ```typescript
  // Option 1: Nested Map structure
  Map<CountryCode, Map<PaymentMethod, FeeConfig>>
  
  // Option 2: Tree structure
  interface SurchargeRulesTree {
    [countryCode: string]: {
      [paymentMethod: string]: FeeConfig;
    };
  }
  ```
- Consider using Trie or other advanced data structures if beneficial
- Optimize for O(1) or O(log n) lookups
- Support efficient iteration over rules
- Document time/space complexity

**Verification**: Lookups are efficient, structure supports hierarchy, memory usage is optimized

## Dependencies
- [ ] Task 2.1
- [ ] Task 2.4

## Testing Instructions
- Test lookup performance (country + method → fee config)
- Verify hierarchy is correctly structured
- Check memory usage is reasonable
- Document complexity analysis

## Notes
Demonstrates advanced data structure knowledge

## Completed
[ ] Pending / [x] Completed

