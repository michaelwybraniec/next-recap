# Project Backlog

## Epics

### [x] [Epic 1: Project setup & configuration (Next.js, TypeScript, Stripe)](tasks/planned/epic-1.md)
**Tasks:**
- [x] [Task 1.1: Initialize Next.js project with TypeScript](tasks/planned/task-1-1.md)
- [x] [Task 1.2: Configure TypeScript strict mode](tasks/planned/task-1-2.md)
- [x] [Task 1.3: Install and configure Stripe SDK](tasks/planned/task-1-3.md)
- [x] [Task 1.4: Setup ESLint and Prettier](tasks/planned/task-1-4.md)
- [x] [Task 1.5: Create project folder structure](tasks/planned/task-1-5.md)
- [x] [Task 1.6: Configure environment variables](tasks/planned/task-1-6.md)

### [x] [Epic 2: Payment surcharge calculation engine (country-based rules from EUR guide)](tasks/planned/epic-2.md)
**Tasks:**
- [x] [Task 2.1: Define TypeScript interfaces for surcharge types](tasks/planned/task-2-1.md)
- [x] [Task 2.2: Implement getCountryRule() function (EU restrictions)](tasks/planned/task-2-2.md)
- [x] [Task 2.3: Implement calculateSurcharge() function (all payment methods)](tasks/planned/task-2-3.md)
- [x] [Task 2.4: Create country rule constants/data structure](tasks/planned/task-2-4.md)
- [x] [Task 2.5: Create unit tests for surcharge calculations](tasks/planned/task-2-5.md)

### [x] [Epic 3: Efficient data structure design for nested field storage](tasks/planned/epic-3.md)
**Tasks:**
- [x] [Task 3.1: Design data structure for payment metadata (deep nested)](tasks/planned/task-3-1.md)
- [x] [Task 3.2: Design data structure for surcharge rules hierarchy](tasks/planned/task-3-2.md)
- [x] [Task 3.3: Implement memory-efficient loading algorithm](tasks/planned/task-3-3.md)
- [x] [Task 3.4: Implement memory-efficient storage algorithm](tasks/planned/task-3-4.md)
- [x] [Task 3.5: Create TypeScript types for nested structures](tasks/planned/task-3-5.md)

### [x] [Epic 4: Stripe payment integration](tasks/planned/epic-4.md)
**Tasks:**
- [x] [Task 4.1: Setup Stripe API routes (Next.js API routes)](tasks/planned/task-4-1.md)
- [x] [Task 4.2: Create payment intent with surcharge](tasks/planned/task-4-2.md)
- [x] [Task 4.3: Implement payment confirmation handler](tasks/planned/task-4-3.md)
- [x] [Task 4.4: Add error handling for Stripe API](tasks/planned/task-4-4.md)
- [x] [Task 4.5: Integrate surcharge calculation with Stripe](tasks/planned/task-4-5.md)

### [x] [Epic 5: Clean UI for checkout with transparent fee breakdown](tasks/planned/epic-5.md)
**Tasks:**
- [x] [Task 5.1: Create checkout page component](tasks/planned/task-5-1.md)
- [x] [Task 5.2: Build fee breakdown display component](tasks/planned/task-5-2.md)
- [x] [Task 5.3: Add country selector component](tasks/planned/task-5-3.md)
- [x] [Task 5.4: Add payment method selector](tasks/planned/task-5-4.md)
- [x] [Task 5.5: Implement real-time surcharge calculation display](tasks/planned/task-5-5.md)
- [x] [Task 5.6: Add loading and error states](tasks/planned/task-5-6.md)

## Unplanned Tasks

*No unplanned tasks yet*

## Completed Tasks

- [x] Epic 1: Project setup & configuration (Next.js, TypeScript, Stripe)
  - [x] Task 1.1: Initialize Next.js project with TypeScript
  - [x] Task 1.2: Configure TypeScript strict mode
  - [x] Task 1.3: Install and configure Stripe SDK
  - [x] Task 1.4: Setup ESLint and Prettier
  - [x] Task 1.5: Create project folder structure
  - [x] Task 1.6: Configure environment variables

- [x] Epic 2: Payment surcharge calculation engine (country-based rules from EUR guide)
  - [x] Task 2.1: Define TypeScript interfaces for surcharge types
  - [x] Task 2.2: Implement getCountryRule() function (EU restrictions)
  - [x] Task 2.3: Implement calculateSurcharge() function (all payment methods)
  - [x] Task 2.4: Create country rule constants/data structure
  - [x] Task 2.5: Create unit tests for surcharge calculations

- [x] Epic 3: Efficient data structure design for nested field storage
  - [x] Task 3.1: Design data structure for payment metadata (deep nested)
  - [x] Task 3.2: Design data structure for surcharge rules hierarchy
  - [x] Task 3.3: Implement memory-efficient loading algorithm
  - [x] Task 3.4: Implement memory-efficient storage algorithm
  - [x] Task 3.5: Create TypeScript types for nested structures

- [x] Epic 4: Stripe payment integration
  - [x] Task 4.1: Setup Stripe API routes (Next.js API routes)
  - [x] Task 4.2: Create payment intent with surcharge
  - [x] Task 4.3: Implement payment confirmation handler
  - [x] Task 4.4: Add error handling for Stripe API
  - [x] Task 4.5: Integrate surcharge calculation with Stripe

- [x] Epic 5: Clean UI for checkout with transparent fee breakdown
  - [x] Task 5.1: Create checkout page component
  - [x] Task 5.2: Build fee breakdown display component
  - [x] Task 5.3: Add country selector component
  - [x] Task 5.4: Add payment method selector
  - [x] Task 5.5: Implement real-time surcharge calculation display
  - [x] Task 5.6: Add loading and error states

---

**Project Goals:** Build a payment app with Stripe integration, Calculate payment surcharges (EUR) with country-specific rules, Demonstrate TypeScript skills (backend & frontend), Show system design with efficient data structures for loading/storing deep nested fields, Show memory-efficient algorithms, Focus on React and Next.js best practices, Keep it simple and readable (interview-ready)

**Technology Stack:** TypeScript (backend & frontend), React, Next.js, Stripe, Efficient data structures for system design

**Success Criteria:** Working payment flow, Accurate surcharge calculation based on country/payment method (following EUR guide), Clean, readable code demonstrating solid TypeScript/React skills, Simple implementation without over-engineering, Efficient handling of deep nested data structures, Interview-ready: can explain architecture and decisions clearly

---

## 📝 Documentation Maintenance

**IMPORTANT**: The root-level `README.md` must be kept up-to-date as the project progresses.

### When to Update README.md

1. **After completing each Epic**: Update the "Completed Features" section
2. **After major architectural decisions**: Update "Architecture & Design Decisions"
3. **When adding new dependencies**: Update "Technology Stack" and "Available Scripts"
4. **When project structure changes**: Update "Code Organization"
5. **When adding new features**: Update relevant sections

### What to Update

- ✅ **Project Status**: Mark completed epics and tasks
- ✅ **Completed Features**: Add new features as they're completed
- ✅ **Architecture & Design Decisions**: Document new design patterns
- ✅ **Code Organization**: Update if folder structure changes
- ✅ **Available Scripts**: Add new npm scripts
- ✅ **Key Technical Concepts**: Document new technical implementations

### Update Checklist

When completing an epic or major feature:
- [ ] Update "Completed Features" section
- [ ] Update "Project Status" section
- [ ] Add any new technical concepts to "Key Technical Concepts"
- [ ] Update "Code Organization" if structure changed
- [ ] Add new scripts to "Available Scripts" if applicable
- [ ] Document architectural decisions in "Architecture & Design Decisions"

**Note**: This is an interview project - keeping README.md current demonstrates attention to documentation and helps explain the project clearly.

---

## 📚 Reference Documents

**Methodology:**
- `../docs/zenflow/requirements.md` - Zenflow PRD template and example
- `../docs/zenflow/spec.md` - Zenflow technical specification template
- `../docs/zenflow/plan.md` - Zenflow implementation plan with step-by-step tasks

**Project Requirements:**
- `../docs/stage-1-notes.md` - Initial project notes (Stripe, authentication, payment, system design)
- `../docs/surcharge-eur.md` - Payment surcharge guide with country-based rules and JavaScript calculator examples
