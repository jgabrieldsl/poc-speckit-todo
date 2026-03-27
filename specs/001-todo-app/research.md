# Research & Decisions: Todo App

### Decision: Module-Based MVVM in Next.js
**Rationale**: The user explicitly requested MVVM architecture separated by `/modules`. 
- **Model**: TS Interfaces and classes handling persistence rules and interacting directly with LocalStorage (`TodoStorage.ts`).
- **ViewModel**: React hooks (`useTodoViewModel.ts`) acting as the Controller of state, managing in-memory array data, search query, and current filter status. This connects the Model to the View without entangling React DOM elements.
- **View**: Simple functional React components (`TodoView.tsx`) that receive state and actions from the ViewModel to display UI elements.

### Decision: Avoiding Barrel Files
**Rationale**: The request mandates "Cuidado com Barrel Fill's", interpreted as an explicit restriction against barrel files (e.g., `index.ts` doing `export * from './Component'`). This reduces circular dependency risks, solves potential Next.js module loading quirks, and enforces transparent direct imports for all components. Example constraint: `import TodoList from '@/modules/todo/views/TodoList'` instead of `import { TodoList } from '@/modules/todo/views'`.

### Decision: Components as `export default`
**Rationale**: All React Views will strictly use default exports (e.g. `export default function TodoList`) per user requirements. ViewModels (hooks) and Models can still use normal or named exports following general TS standard, but `.tsx` UI components are constrained to default.
