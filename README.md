# Project Dashboard - Admin Dashboard Take-Home Assignment

A Next.js admin dashboard for managing nested project data (Projects → Tasks → Subtasks) with full CRUD operations and cascading status updates.

## Features

- **Nested Data Management** : Three-level hierarchy (Projects → Tasks → Subtasks)
- **Expand/Collapse** : Interactive UI for showing/hiding nested items
- **Inline Status Updates** : Dropdown selects for changing item status
- **Full CRUD Operations** : Create, Read, Update, and Delete at all levels
- **Cascading Updates** : Status changes propagate up the hierarchy automatically
- **Inline Editing** : Edit titles with keyboard shortcuts (Enter to save, Escape to cancel)

## Tech Stack

- **Framework** : Next.js 15 (App Router)
- **Language** : TypeScript
- **Styling** : Tailwind CSS
- **State Management** : Zustand
- **Icons** : Lucide React

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000/) to view the dashboard.

### Build

```bash
npm run build
npm start
```

## Architecture

### Component Structure

The application follows a hierarchical component structure that mirrors the data model:

```
Dashboard (Container)
  └─ ProjectList (Store Consumer)
      ├─ ProjectItem (Expandable)
      │   └─ TaskList
      │       ├─ TaskItem (Expandable)
      │       │   └─ SubtaskList
      │       │       └─ SubtaskItem
      │       └─ AddItemButton (Reusable)
      └─ AddItemButton (Reusable)
```

**Design Decisions:**

- **Composition over Props Drilling** : Each level handles its own data and passes down only necessary callbacks
- **Presentational Components** : `StatusBadge` and `AddItemButton` are reusable across all levels
- **Single Responsibility** : Each component manages one level of the hierarchy

### State Management

**Zustand** was chosen for state management for several reasons:

1. **Simplicity** : Minimal boilerplate compared to Redux or Context API
2. **Performance** : No unnecessary re-renders; components subscribe only to needed state
3. **TypeScript Support** : Excellent type inference out of the box
4. **No Provider Hell** : Direct hook access without context providers

**Store Structure:**

```typescript
{
  projects: Project[],
  // CRUD operations for each level
  addProject, updateProject, deleteProject, updateProjectStatus,
  addTask, updateTask, deleteTask, updateTaskStatus,
  addSubtask, updateSubtask, deleteSubtask, updateSubtaskStatus
}
```

**Cascading Logic:**
The `calculateStatus` helper function automatically computes parent status based on children:

- If all children are "completed" → parent becomes "completed"
- If any child is "in-progress" → parent becomes "in-progress"
- Otherwise → parent remains "todo"

This runs automatically when any child status changes, ensuring the hierarchy stays consistent.

### Data Model

```typescript
Project {
  id: string
  title: string
  status: 'todo' | 'in-progress' | 'completed'
  tasks: Task[]
}

Task {
  id: string
  title: string
  status: Status
  projectId: string
  subtasks: Subtask[]
}

Subtask {
  id: string
  title: string
  status: Status
  taskId: string
}
```

**Trade-offs:**

- **Nested vs. Normalized** : Used nested structure for simplicity. In a real app with large datasets, I'd normalize the data (separate arrays for projects/tasks/subtasks with ID references) for better performance
- **IDs** : Using timestamp-based IDs (`Date.now()`) for simplicity. Production would use UUIDs or backend-generated IDs

## Performance Considerations

### Current Optimizations

1. **Controlled Expansion State** : Each expandable item manages its own expansion state locally, preventing unnecessary parent re-renders
2. **Zustand Selectors** : Components could be optimized further by using Zustand selectors to subscribe only to specific slices of state
3. **Event Delegation** : Uses React's synthetic event system efficiently

### Future Optimizations (with more time)

1. **React.memo** : Memoize `ProjectItem`, `TaskItem`, and `SubtaskItem` to prevent re-renders when sibling data changes
2. **useMemo for Computed Values** : Cache computed values like completion percentages and item counts
3. **Virtual Scrolling** : For large lists (100+ projects), implement virtual scrolling with `react-window`
4. **Debounced Updates** : Debounce title editing to reduce state updates during typing
5. **Optimistic Updates** : Show changes immediately in UI before persistence
6. **Lazy Loading** : Load subtasks on-demand rather than keeping entire tree in memory

## What I'd Improve with More Time

### Features

- **Drag & Drop** : Reorder items and move tasks between projects
- **Filtering & Search** : Filter by status, search by title
- **Bulk Actions** : Select multiple items for batch operations
- **Progress Indicators** : Visual progress bars showing completion percentage
- **Due Dates** : Add deadline tracking with overdue indicators
- **Undo/Redo** : Action history with keyboard shortcuts
- **Export/Import** : JSON export for data portability

### Technical Improvements

- **Unit Tests** : Jest + React Testing Library for component testing
- **E2E Tests** : Playwright for critical user flows
- **Accessibility** : ARIA labels, keyboard navigation, screen reader support
- **Error Boundaries** : Graceful error handling and recovery
- **Data Persistence** : localStorage or API integration
- **Animations** : Smooth transitions for expand/collapse and CRUD operations
- **Loading States** : Skeleton screens for better UX
- **Form Validation** : Better input validation and error messages

### Code Quality

- **Custom Hooks** : Extract common logic (useExpandable, useEditMode)
- **Error Handling** : Comprehensive try-catch blocks and user feedback
- **Documentation** : JSDoc comments for complex functions
- **Storybook** : Component documentation and visual testing
- **CI/CD** : Automated testing and deployment pipeline

## Project Structure

```
admin-dashboard/
├── app/
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main page (renders Dashboard)
├── components/
│   ├── Dashboard.tsx       # Main container
│   ├── ProjectList.tsx     # Project list with store connection
│   ├── ProjectItem.tsx     # Individual project with expand/collapse
│   ├── TaskList.tsx        # Task list
│   ├── TaskItem.tsx        # Individual task with expand/collapse
│   ├── SubtaskList.tsx     # Subtask list
│   ├── SubtaskItem.tsx     # Individual subtask
│   ├── AddItemButton.tsx   # Reusable add button with inline form
│   └── StatusBadge.tsx     # Status display and selector
├── store/
│   └── useProjectStore.ts  # Zustand store with all CRUD operations
├── types/
│   └── index.ts            # TypeScript interfaces
└── lib/
    └── mockData.ts         # Initial mock data

```

## Time Spent

Approximately **6-7 hours** total:

- Architecture & Planning: 1 hour
- Component Development: 3 hours
- State Management & Cascading Logic: 1.5 hours
- Styling & Polish: 1 hour
- Documentation: 0.5 hours

## Author

Timothy - Senior Frontend Developer Candidate

---

_This project was created as a take-home assignment to demonstrate React/Next.js skills, state management, and architectural decision-making._
