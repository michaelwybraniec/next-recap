# Technical Specification: Markdown Kanban Board

## Technical Context

### Stack
- **Runtime**: Node.js 18+
- **Framework**: React 18.3+ with TypeScript 5.x
- **Build Tool**: Vite 5.x
- **Styling**: Tailwind CSS 3.x
- **Drag & Drop**: @dnd-kit/core + @dnd-kit/sortable (modern, accessible alternative to react-beautiful-dnd)
- **Markdown Parsing**: gray-matter (frontmatter) + react-markdown (rendering)
- **Type Checking**: TypeScript with strict mode enabled

### Development Tools
- ESLint with TypeScript and React plugins
- Prettier for code formatting
- TypeScript compiler for type checking

## Implementation Approach

### Architecture Pattern
Clean, layered architecture following React best practices:
- **Presentation Layer**: React components (UI only)
- **Business Logic Layer**: Custom hooks (data fetching, state management)
- **Data Layer**: Types/interfaces, parsing utilities, sample data

### Key Design Decisions

1. **State Management**: React Context + hooks (no Redux needed for this scope)
2. **Sample Data Approach**: Pre-configured markdown task samples stored as strings in code
3. **Component Strategy**: Composition over configuration, small focused components
4. **Type Safety**: Strict TypeScript, no `any` types, comprehensive interfaces
5. **Styling**: Tailwind utility classes with custom configuration for design tokens

## Source Code Structure

```
markdown-kanban/
├── src/
│   ├── components/
│   │   ├── Board/
│   │   │   ├── Board.tsx           # Main kanban board container
│   │   │   ├── Column.tsx          # Individual column (To Do, In Progress, Done)
│   │   │   └── EmptyColumn.tsx     # Empty state component
│   │   ├── Task/
│   │   │   ├── TaskCard.tsx        # Draggable task card
│   │   │   └── TaskDetail.tsx      # Modal/panel for full task view
│   │   └── Layout/
│   │       ├── Header.tsx          # App header
│   │       └── LoadingState.tsx    # Loading indicator
│   ├── hooks/
│   │   ├── useTasks.ts            # Load and manage task data
│   │   └── useDragDrop.ts         # Drag-and-drop logic
│   ├── types/
│   │   └── task.ts                # Task-related TypeScript interfaces
│   ├── utils/
│   │   └── markdownParser.ts      # Parse markdown frontmatter
│   ├── data/
│   │   └── sampleTasks.ts         # Sample markdown task data
│   ├── App.tsx                     # Root component
│   ├── main.tsx                    # Entry point
│   └── index.css                   # Tailwind imports + global styles
├── public/
│   └── favicon.ico
├── index.html
├── package.json
├── tsconfig.json                   # Strict TypeScript config
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── .prettierrc
└── .gitignore
```

## Data Models

### Core Interfaces

```typescript
// src/types/task.ts

export type TaskStatus = 'todo' | 'in-progress' | 'done';

export interface TaskMetadata {
  title: string;
  status: TaskStatus;
  description?: string;
}

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  description: string;
  rawContent: string; // Full markdown content
}

export interface Column {
  id: TaskStatus;
  title: string;
  tasks: Task[];
}
```

### Sample Data Format

```typescript
// src/data/sampleTasks.ts

export const SAMPLE_TASKS: string[] = [
  `---
title: Setup project structure
status: done
---

Initialize Vite project with React and TypeScript. Configure Tailwind CSS and ESLint.`,
  
  `---
title: Implement drag and drop
status: in-progress
---

Integrate @dnd-kit for drag-and-drop functionality between columns.`,
  // ... 6-8 total tasks
];
```

## Component Specifications

### 1. Board Component
**File**: `src/components/Board/Board.tsx`

**Responsibilities**:
- Render three columns with proper layout
- Manage drag-and-drop context
- Pass tasks to columns based on status

**Props**: None (gets data from context/hook)

**State**: None (stateless presentation)

### 2. Column Component
**File**: `src/components/Board/Column.tsx`

**Responsibilities**:
- Display column title
- Render task cards or empty state
- Handle drop zone for drag-and-drop

**Props**:
```typescript
interface ColumnProps {
  column: Column;
  onTaskMove?: (taskId: string, newStatus: TaskStatus) => void;
}
```

### 3. TaskCard Component
**File**: `src/components/Task/TaskCard.tsx`

**Responsibilities**:
- Display task title and description snippet
- Make card draggable
- Handle click to open detail view

**Props**:
```typescript
interface TaskCardProps {
  task: Task;
  onTaskClick: (task: Task) => void;
}
```

### 4. TaskDetail Component
**File**: `src/components/Task/TaskDetail.tsx`

**Responsibilities**:
- Modal/panel overlay with full task details
- Render markdown content
- Close on outside click or ESC key

**Props**:
```typescript
interface TaskDetailProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
}
```

## Custom Hooks

### useTasks Hook
**File**: `src/hooks/useTasks.ts`

**Purpose**: Manage task state and operations

**Interface**:
```typescript
interface UseTasksReturn {
  columns: Column[];
  loading: boolean;
  updateTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
  getTaskById: (taskId: string) => Task | undefined;
}

export function useTasks(): UseTasksReturn;
```

**Implementation**:
- Load sample tasks on mount
- Parse markdown using gray-matter
- Group tasks by status into columns
- Provide update function for drag-and-drop

## Utilities

### Markdown Parser
**File**: `src/utils/markdownParser.ts`

**Functions**:
```typescript
export function parseMarkdownTask(markdown: string, id: string): Task;
export function parseAllTasks(markdownArray: string[]): Task[];
```

**Logic**:
- Use gray-matter to extract frontmatter
- Validate required fields (title, status)
- Generate unique IDs (UUID or hash)
- Return typed Task objects

## Styling Approach

### Tailwind Configuration
- Custom color palette for status indicators
- Spacing scale for consistent layout
- Shadow utilities for card elevation
- Animation utilities for drag states

### Design Tokens
```javascript
// tailwind.config.js
{
  colors: {
    todo: '#EAB308',      // Yellow
    'in-progress': '#3B82F6', // Blue
    done: '#10B981',      // Green
  },
  animation: {
    'slide-in': 'slideIn 0.2s ease-out',
  }
}
```

## Delivery Phases

### Phase 1: Project Setup & Core Infrastructure (Foundation)
**Deliverable**: Bootstrapped project with configuration

- Initialize Vite + React + TypeScript project
- Install and configure Tailwind CSS
- Setup ESLint and TypeScript strict mode
- Create project structure (folders, empty files)
- Add .gitignore with common patterns
- Verify: `npm run dev` starts, `npm run build` succeeds

### Phase 2: Data Layer (Types & Parsing)
**Deliverable**: Type-safe data models and parsing logic

- Define TypeScript interfaces in `src/types/task.ts`
- Implement markdown parser in `src/utils/markdownParser.ts`
- Create sample tasks in `src/data/sampleTasks.ts` (6-8 tasks)
- Implement `useTasks` hook with parsing logic
- Verify: Type checking passes, tasks parse correctly

### Phase 3: Core UI Components (Structure)
**Deliverable**: Static kanban board layout

- Build Board component with 3-column layout
- Build Column component with proper styling
- Build TaskCard component (static, no drag yet)
- Build EmptyColumn component for empty states
- Style with Tailwind (cards, shadows, spacing)
- Verify: Board displays all tasks in correct columns

### Phase 4: Drag & Drop Functionality (Interaction)
**Deliverable**: Working drag-and-drop between columns

- Install and configure @dnd-kit
- Implement draggable TaskCard
- Implement droppable Column
- Connect to `useTasks` update function
- Add visual feedback (opacity, shadows during drag)
- Verify: Drag-and-drop updates task status smoothly

### Phase 5: Task Detail View (Enhancement)
**Deliverable**: Full task detail modal

- Build TaskDetail modal component
- Integrate react-markdown for content rendering
- Add modal state management
- Implement keyboard shortcuts (ESC to close)
- Add smooth transitions
- Verify: Click card opens modal, markdown renders

### Phase 6: Polish & Optimization (Final)
**Deliverable**: Production-ready application

- Add Header component with app title
- Add LoadingState component
- Implement React.memo on TaskCard
- Add transitions and animations
- Handle edge cases (long titles, empty columns)
- Final TypeScript/ESLint check
- Verify: All success criteria met

## Verification Approach

### Build Commands
```bash
npm run dev          # Start development server
npm run build        # Production build
npm run type-check   # TypeScript validation (if configured)
npm run lint         # ESLint validation
```

### Manual Testing Checklist
- [ ] All 6-8 sample tasks load and display
- [ ] Tasks appear in correct columns based on status
- [ ] Drag task from To Do → In Progress works
- [ ] Drag task from In Progress → Done works
- [ ] Drag task backwards (Done → To Do) works
- [ ] Click task card opens detail modal
- [ ] Modal displays full markdown content
- [ ] Modal closes on backdrop click
- [ ] Modal closes on ESC key
- [ ] Empty columns show appropriate empty state
- [ ] Long task titles handle gracefully (truncation/wrap)
- [ ] Long descriptions handle gracefully (truncation with "...")
- [ ] Drag animation is smooth (60fps)
- [ ] No TypeScript errors
- [ ] No ESLint warnings
- [ ] Build succeeds without errors

### Quality Gates
1. **TypeScript**: Zero type errors with strict mode
2. **Linting**: Zero ESLint errors, warnings acceptable if justified
3. **Build**: Production build completes successfully
4. **Functionality**: All manual test cases pass
5. **Performance**: Smooth interactions, no jank

## Technical Risks & Mitigations

### Risk 1: @dnd-kit Learning Curve
**Mitigation**: Follow official documentation examples, keep implementation simple

### Risk 2: Markdown Parser Edge Cases
**Mitigation**: Validate frontmatter format strictly, provide fallbacks for missing fields

### Risk 3: Performance with Many Tasks
**Mitigation**: Use React.memo on TaskCard, limit sample data to 6-8 tasks

### Risk 4: TypeScript Strictness Slowing Development
**Mitigation**: Define interfaces upfront, acceptable to iterate on types as needed

## Future Enhancements (Out of Scope for MVP)

These are explicitly **not** included but documented for future reference:
- File System Access API for local markdown files
- GitHub API integration for remote repositories
- Persisting status changes back to markdown files
- Task editing/creation within the app
- Task filtering and search
- Multiple board support
- Task categories/tags

## Success Metrics

### For 5-Minute Interview Demo
- Can explain architecture in < 2 minutes
- Can demonstrate drag-and-drop smoothly
- Can show task detail view
- Can point out TypeScript usage
- Code is clean enough to show any file on screen

### Technical Quality
- TypeScript strict mode: ✅ No errors
- ESLint: ✅ Clean
- Build: ✅ Succeeds
- UI: ✅ Polished and smooth
- Code: ✅ Readable and well-organized
