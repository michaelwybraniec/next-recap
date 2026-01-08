# Full SDD workflow

## Configuration
- **Artifacts Path**: {@artifacts_path} → `.zenflow/tasks/{task_id}`

---

## Workflow Steps

### [x] Step: Requirements
<!-- chat-id: ed41b9da-313d-456d-9a90-c0629ab5e873 -->

Create a Product Requirements Document (PRD) based on the feature description.

1. Review existing codebase to understand current architecture and patterns
2. Analyze the feature definition and identify unclear aspects
3. Ask the user for clarifications on aspects that significantly impact scope or user experience
4. Make reasonable decisions for minor details based on context and conventions
5. If user can't clarify, make a decision, state the assumption, and continue

Save the PRD to `{@artifacts_path}/requirements.md`.

### [x] Step: Technical Specification
<!-- chat-id: e21bdb99-5579-4c91-8a02-0393d668a14a -->

Create a technical specification based on the PRD in `{@artifacts_path}/requirements.md`.

1. Review existing codebase architecture and identify reusable components
2. Define the implementation approach

Save to `{@artifacts_path}/spec.md` with:
- Technical context (language, dependencies)
- Implementation approach referencing existing code patterns
- Source code structure changes
- Data model / API / interface changes
- Delivery phases (incremental, testable milestones)
- Verification approach using project lint/test commands

### [x] Step: Planning
<!-- chat-id: 6158d136-8ca9-46a7-aa83-0937178632c3 -->

Create a detailed implementation plan based on `{@artifacts_path}/spec.md`.

1. Break down the work into concrete tasks
2. Each task should reference relevant contracts and include verification steps
3. Replace the Implementation step below with the planned tasks

Rule of thumb for step size: each step should represent a coherent unit of work (e.g., implement a component, add an API endpoint, write tests for a module). Avoid steps that are too granular (single function) or too broad (entire feature).

If the feature is trivial and doesn't warrant full specification, update this workflow to remove unnecessary steps and explain the reasoning to the user.

Save to `{@artifacts_path}/plan.md`.

### [x] Step: Initialize Vite Project with React and TypeScript
<!-- chat-id: 97646e57-bca7-470a-af80-20bbca33ce97 -->

Initialize a new Vite project with React and TypeScript template.

**Tasks**:
- Create project using `npm create vite@latest`
- Install dependencies
- Verify dev server runs with `npm run dev`
- Verify build succeeds with `npm run build`

**Verification**: Dev server starts without errors, build completes successfully

---

### [x] Step: Configure Tailwind CSS and Development Tools
<!-- chat-id: c9a91468-9739-4994-84ab-acff2ee563ee -->

Setup Tailwind CSS, ESLint, Prettier, and TypeScript strict mode.

**Tasks**:
- Install Tailwind CSS and its dependencies (postcss, autoprefixer)
- Create `tailwind.config.js` and `postcss.config.js`
- Configure Tailwind in `src/index.css`
- Setup ESLint with TypeScript and React plugins
- Create `.prettierrc` for code formatting
- Update `tsconfig.json` to enable strict mode
- Create `.gitignore` with node_modules, dist, build, .cache, *.log

**Verification**: `npm run lint` executes, TypeScript strict mode enabled in tsconfig.json

---

### [x] Step: Create Project Structure
<!-- chat-id: 7c3000a3-3d5e-4f0d-bc80-c635a75a597b -->

Create folder structure and empty component files per spec.

**Tasks**:
- Create `src/components/Board/` directory with Board.tsx, Column.tsx, EmptyColumn.tsx
- Create `src/components/Task/` directory with TaskCard.tsx, TaskDetail.tsx
- Create `src/components/Layout/` directory with Header.tsx, LoadingState.tsx
- Create `src/hooks/` directory with useTasks.ts
- Create `src/types/` directory with task.ts
- Create `src/utils/` directory with markdownParser.ts
- Create `src/data/` directory with sampleTasks.ts

**Verification**: All directories and files exist, project structure matches spec

---

### [x] Step: Define TypeScript Interfaces
<!-- chat-id: 619fb769-cd8d-4f0a-b195-5cb845f23367 -->

Implement type-safe data models in `src/types/task.ts`.

**Tasks**:
- Define `TaskStatus` type ('todo' | 'in-progress' | 'done')
- Define `TaskMetadata` interface
- Define `Task` interface with id, title, status, description, rawContent
- Define `Column` interface

**Verification**: `npm run build` succeeds with no TypeScript errors

---

### [x] Step: Create Sample Markdown Tasks
<!-- chat-id: 3db5d513-6be3-4893-84ef-165cf981e066 -->

Create 6-8 sample tasks in `src/data/sampleTasks.ts`.

**Tasks**:
- Export `SAMPLE_TASKS` array with markdown strings
- Include 2-3 tasks for each status (todo, in-progress, done)
- Tasks should have valid frontmatter (title, status) and description content

**Verification**: Sample data file exists and exports valid markdown strings

---

### [x] Step: Implement Markdown Parser
<!-- chat-id: 513f375d-c437-4457-aeb7-2a5b52958b9d -->

Build parsing utilities in `src/utils/markdownParser.ts`.

**Tasks**:
- Install `gray-matter` package
- Implement `parseMarkdownTask(markdown: string, id: string): Task`
- Implement `parseAllTasks(markdownArray: string[]): Task[]`
- Use gray-matter to extract frontmatter
- Generate unique IDs for tasks
- Handle missing or invalid frontmatter gracefully

**Verification**: TypeScript type checking passes, parser returns properly typed Task objects

---

### [ ] Step: Implement useTasks Hook
<!-- chat-id: 9a6845a9-5607-49d2-a9d1-6202028d8192 -->

Create task state management hook in `src/hooks/useTasks.ts`.

**Tasks**:
- Import parseAllTasks and SAMPLE_TASKS
- Implement `useTasks` hook returning columns, loading, updateTaskStatus, getTaskById
- Parse sample tasks on mount
- Group tasks by status into Column objects
- Implement updateTaskStatus function to move tasks between columns
- Add loading state handling

**Verification**: Hook compiles without TypeScript errors, returns correct interface

---

### [ ] Step: Build Board Component

Create main kanban board container in `src/components/Board/Board.tsx`.

**Tasks**:
- Import Column component and useTasks hook
- Render three Column components (To Do, In Progress, Done)
- Use Tailwind classes for 3-column grid layout
- Pass appropriate column data to each Column component

**Verification**: Board component renders without errors, displays 3 columns

---

### [ ] Step: Build Column Component

Implement column display in `src/components/Board/Column.tsx`.

**Tasks**:
- Define ColumnProps interface
- Render column title with status-based styling
- Map through column.tasks and render placeholder for each
- Show EmptyColumn when tasks array is empty
- Apply Tailwind styling for column container

**Verification**: Columns display titles and handle empty state

---

### [ ] Step: Build TaskCard Component

Create task card component in `src/components/Task/TaskCard.tsx`.

**Tasks**:
- Define TaskCardProps interface
- Display task title prominently
- Display description snippet (first 100 chars with ellipsis)
- Add status indicator dot/badge
- Apply Tailwind styling (card, shadow, padding, hover effects)
- Add onClick handler to trigger onTaskClick prop

**Verification**: Task cards render with title, description, and status indicator

---

### [ ] Step: Build EmptyColumn Component

Create empty state component in `src/components/Board/EmptyColumn.tsx`.

**Tasks**:
- Display message "No tasks" with icon or illustration
- Apply Tailwind styling (muted colors, centered text)

**Verification**: Empty state displays when column has no tasks

---

### [ ] Step: Integrate Components in App

Wire up all components in `src/App.tsx`.

**Tasks**:
- Import Board component
- Remove default Vite boilerplate
- Render Board component
- Apply basic layout styling

**Verification**: `npm run dev` shows kanban board with all sample tasks in correct columns

---

### [ ] Step: Install and Configure @dnd-kit

Setup drag-and-drop library.

**Tasks**:
- Install `@dnd-kit/core` and `@dnd-kit/sortable`
- Import necessary components (DndContext, DragOverlay, etc.)
- Setup DndContext in Board component
- Create sensors for mouse and touch

**Verification**: Dependencies installed, no TypeScript errors

---

### [ ] Step: Implement Draggable TaskCard

Make TaskCard draggable using @dnd-kit.

**Tasks**:
- Wrap TaskCard with useSortable hook
- Add draggable attributes and listeners
- Apply transform styles during drag
- Add visual feedback (opacity, cursor changes)

**Verification**: Task cards are draggable with visual feedback

---

### [ ] Step: Implement Droppable Columns

Make columns accept dropped tasks.

**Tasks**:
- Configure Column as drop zone using useDroppable
- Add droppable attributes
- Style drop zone with visual feedback on drag over

**Verification**: Columns accept dropped tasks with visual feedback

---

### [ ] Step: Connect Drag-and-Drop to State

Wire drag-and-drop to update task status.

**Tasks**:
- Implement onDragEnd handler in Board
- Call updateTaskStatus from useTasks when task is dropped
- Ensure task moves to correct column based on drop target
- Handle edge cases (drag cancel, invalid drops)

**Verification**: Dragging task between columns updates its status and re-renders in new column

---

### [ ] Step: Build TaskDetail Modal

Create task detail view in `src/components/Task/TaskDetail.tsx`.

**Tasks**:
- Install `react-markdown` package
- Define TaskDetailProps interface (task, isOpen, onClose)
- Create modal overlay with backdrop
- Display task title, status, and full description
- Render markdown content using react-markdown
- Add close button

**Verification**: Modal component compiles without errors

---

### [ ] Step: Implement Modal State Management

Add modal functionality to App.

**Tasks**:
- Add selectedTask state in App component
- Pass onTaskClick handler to TaskCard
- Render TaskDetail modal with selectedTask
- Implement close handler to clear selectedTask

**Verification**: Clicking task card opens modal with task details

---

### [ ] Step: Add Modal Interactions

Enhance modal with keyboard and click interactions.

**Tasks**:
- Close modal on backdrop click
- Close modal on ESC key press
- Add smooth fade-in/fade-out transitions
- Prevent scroll on body when modal is open

**Verification**: Modal closes on backdrop click and ESC key, transitions smoothly

---

### [ ] Step: Build Header Component

Create app header in `src/components/Layout/Header.tsx`.

**Tasks**:
- Display app title "Markdown Kanban Board"
- Apply Tailwind styling (padding, border, background)
- Add optional subtitle or logo

**Verification**: Header displays at top of app

---

### [ ] Step: Build LoadingState Component

Create loading indicator in `src/components/Layout/LoadingState.tsx`.

**Tasks**:
- Display loading spinner or skeleton
- Apply Tailwind styling for centered display

**Verification**: Loading state renders correctly

---

### [ ] Step: Add Loading State to App

Show loading state while tasks are parsing.

**Tasks**:
- Use loading state from useTasks hook
- Conditionally render LoadingState component
- Show Board only when loading is false

**Verification**: Loading state displays briefly on initial load

---

### [ ] Step: Optimize with React.memo

Prevent unnecessary re-renders of TaskCard.

**Tasks**:
- Wrap TaskCard export with React.memo
- Add props comparison function if needed

**Verification**: Dragging one task doesn't re-render other task cards

---

### [ ] Step: Add Animations and Transitions

Polish UI with smooth animations.

**Tasks**:
- Add Tailwind animation config for drag states
- Add card hover transitions
- Add smooth status badge transitions
- Ensure 60fps drag performance

**Verification**: All interactions feel smooth and polished

---

### [ ] Step: Handle Edge Cases

Ensure robust UI for edge cases.

**Tasks**:
- Test and handle long task titles (truncate with ellipsis)
- Test and handle long descriptions (truncate snippet)
- Test empty columns display correctly
- Test with all tasks in one column

**Verification**: UI handles all edge cases gracefully

---

### [ ] Step: Configure Tailwind Custom Theme

Add custom colors and design tokens.

**Tasks**:
- Update `tailwind.config.js` with custom colors for task statuses
- Add custom spacing or shadows if needed
- Configure animations

**Verification**: Custom theme applied, colors match design

---

### [ ] Step: Final TypeScript and Lint Check

Ensure code quality before completion.

**Tasks**:
- Run `npm run build` and fix any errors
- Run `npm run lint` and fix any errors
- Verify strict TypeScript mode is enabled
- Check for any `any` types and replace with proper types

**Verification**: Zero TypeScript errors, zero lint errors, build succeeds

---

### [ ] Step: Manual Testing

Complete manual testing checklist from spec.

**Tasks**:
- Test all 6-8 sample tasks load and display
- Test drag task from To Do → In Progress
- Test drag task from In Progress → Done
- Test drag task backwards (Done → To Do)
- Test click task opens detail modal
- Test modal displays markdown content
- Test modal closes on backdrop click and ESC
- Test empty columns show empty state
- Test long titles and descriptions

**Verification**: All manual test cases pass

---

### [ ] Step: Final Polish and Cleanup

Final touches before completion.

**Tasks**:
- Remove any console.logs or debug code
- Ensure all components are properly commented (if needed for clarity)
- Verify .gitignore includes all build artifacts
- Check responsive layout works on different desktop sizes
- Take screenshots for presentation if needed

**Verification**: Application is production-ready and demo-ready
