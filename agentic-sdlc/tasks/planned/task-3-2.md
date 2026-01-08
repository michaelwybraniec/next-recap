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

## Security Review
No security concerns. Data structure is for configuration only.

## Risk Assessment
Inefficient hierarchy could impact lookup performance. Ensure O(1) or O(log n) complexity.

## Acceptance Criteria
- [ ] `lib/surcharge/rules-hierarchy.ts` file exists
- [ ] Hierarchical structure designed (Map-based or tree-based)
- [ ] Structure supports country → payment method → fee config lookup
- [ ] Lookup complexity is O(1) or O(log n)
- [ ] Structure supports efficient iteration over rules
- [ ] Time/space complexity documented
- [ ] TypeScript types are correct
- [ ] Structure can be used in calculator

## Definition of Done
- [ ] Rules hierarchy file created
- [ ] Hierarchical structure implemented
- [ ] Efficient lookup performance achieved
- [ ] Complexity analysis documented
- [ ] TypeScript types correct
- [ ] All acceptance criteria met

## Measurable Outcomes
- **Quantitative Metrics**: Lookup time O(1) or O(log n), memory usage optimized
- **Verification Criteria**: Efficient lookups, hierarchy structured correctly, complexity documented
- **Completion Indicators**: Hierarchy file created with efficient data structure
- **Observable Outcomes**: Fast lookups for country/method combinations
- **Quality Attributes**: Optimal time complexity, efficient memory usage, well-documented design

## Notes
Demonstrates advanced data structure knowledge

## Strengths
Shows expertise in designing efficient hierarchical data structures for rule-based systems

## Completed
[ ] Pending / [x] Completed

