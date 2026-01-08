# Product Requirements Document: Markdown Kanban Board

## Overview

A clean, modern Kanban board application that reads markdown files as task inputs and displays them organized by status (To Do, In Progress, Done). Built with TypeScript and React to showcase solid engineering skills in a 5-minute interview presentation.

## Core Objectives

1. **Demonstrate TypeScript proficiency**: Strong typing, interfaces, type safety
2. **Showcase React best practices**: Hooks, component composition, clean architecture
3. **Present clean, readable code**: Easy to understand and explain in 5 minutes
4. **Keep it simple**: No overkill, focused features that work well

## Target Users

- Developers managing tasks in markdown format
- Teams using markdown-based workflows
- Anyone wanting a visual representation of markdown task files

## Functional Requirements

### 1. Task File Parsing

**Priority: MUST HAVE**

- Read markdown files from a local directory
- Parse markdown frontmatter to extract task metadata:
  - `title`: Task title
  - `status`: One of `todo`, `in-progress`, or `done`
  - `description`: Optional task description
- Support standard markdown format:
  ```markdown
  ---
  title: Task Name
  status: in-progress
  ---
  
  Task description content here
  ```

### 2. Kanban Board Display

**Priority: MUST HAVE**

- Display three columns: **To Do**, **In Progress**, **Done**
- Each column shows tasks with matching status
- Task cards display:
  - Title (prominent)
  - Description snippet (first 100 chars)
  - Visual status indicator
- Responsive layout that works on desktop
- Drag-and-drop between columns (updates status)

### 3. Task Interactions

**Priority: SHOULD HAVE**

- Click task card to view full details in a modal/panel
- Drag-and-drop tasks between columns to change status
- Visual feedback during drag operations

### 4. Data Source Options

**Priority: MUST HAVE (Local), COULD HAVE (GitHub)**

**Phase 1 (MVP):**
- Load markdown files from a local directory
- Use File System Access API or pre-configured sample data
- For demo purposes, include 6-8 sample tasks

**Phase 2 (Optional Enhancement):**
- GitHub repository integration via API
- Load markdown files from a specified GitHub repo path
- Read-only mode (no writing back to GitHub for simplicity)

### 5. User Interface

**Priority: MUST HAVE**

- Clean, modern design with Tailwind CSS
- Smooth animations and transitions
- Clear visual hierarchy
- Loading states for async operations
- Empty state handling (no tasks in a column)

## Non-Functional Requirements

### Technology Stack

- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite (fast, modern, simple setup)
- **Styling**: Tailwind CSS
- **Drag & Drop**: react-beautiful-dnd or @dnd-kit/core
- **Markdown Parsing**: gray-matter (frontmatter) + marked or react-markdown
- **Type Checking**: Strict TypeScript configuration

### Code Quality

- Strongly typed throughout (no `any` types unless absolutely necessary)
- Functional components with hooks
- Custom hooks for business logic separation
- Clear component hierarchy
- Minimal external dependencies

### Performance

- Fast initial load (< 2 seconds)
- Smooth drag-and-drop interactions (60fps)
- Efficient re-renders (React.memo where appropriate)

## Out of Scope

The following are explicitly **NOT** included to keep the project focused:

- ❌ Creating/editing tasks within the app (read-only display)
- ❌ Authentication or user management
- ❌ Backend API or database
- ❌ Persisting status changes back to files
- ❌ Multi-board support
- ❌ Task filtering, search, or sorting
- ❌ Task dependencies or relationships
- ❌ Comments or collaboration features
- ❌ Mobile-specific optimizations (desktop focus)
- ❌ Full GitHub Projects API integration (complex OAuth flow)

## Success Criteria

### For the Interview

1. ✅ Code is clean, well-organized, and easy to navigate
2. ✅ TypeScript types are meaningful and demonstrate understanding
3. ✅ React patterns are modern and idiomatic
4. ✅ UI is polished and visually appealing
5. ✅ Application works without bugs in demo
6. ✅ Can explain architecture and decisions in 5 minutes

### Technical Validation

1. ✅ Application builds without errors (`npm run build`)
2. ✅ No TypeScript errors (`npm run type-check`)
3. ✅ No linting errors (`npm run lint`)
4. ✅ Drag-and-drop functionality works smoothly
5. ✅ Handles edge cases (empty columns, long text, etc.)

## Implementation Assumptions

Based on the 5-minute presentation constraint and interview context:

1. **Sample Data**: Will include pre-configured sample markdown tasks in the project
2. **File Loading**: Phase 1 uses sample data; file system access is optional enhancement
3. **Status Persistence**: Drag-and-drop updates UI state only (not persisted to files)
4. **GitHub Integration**: Considered future enhancement, not required for MVP
5. **Testing**: Basic manual testing sufficient; unit tests optional

## User Flow

1. User opens the application
2. Application loads sample markdown tasks (or from configured directory)
3. Tasks are displayed in three columns based on status
4. User can drag tasks between columns to change status
5. User can click a task to view full details
6. UI updates immediately with smooth animations

## Design Principles

- **Simplicity**: Every feature must be easily explainable
- **Quality over Quantity**: Better to have 3 features working perfectly than 10 partially
- **Visual Polish**: Clean design shows attention to detail
- **Type Safety**: Demonstrate TypeScript expertise throughout
- **React Best Practices**: Show understanding of modern React patterns
