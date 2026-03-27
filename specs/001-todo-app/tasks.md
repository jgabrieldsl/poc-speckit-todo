---
description: "Task list template for feature implementation"
---

# Tasks: Todo Management Application

**Input**: Design documents from `/specs/001-todo-app/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Validation**: Each story must be manually validated according to the NO AUTOMATED TESTS principle (set by the Constitution).

**Organization**: Tasks are grouped by user story to enable independent implementation and validation of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

-[x]  T001 Initialize Next.js project with TypeScript utilizing the default `/app` router
-[x]  T002 [P] Clean up default boilerplate and Next.js CSS from `src/app/page.tsx` and `src/app/globals.css`
-[x]  T003 [P] Create base directory structure `src/modules/todo/models/`, `src/modules/todo/view-models/`, `src/modules/todo/views/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

-[x]  T004 Create base `Todo` entity domain interface in `src/modules/todo/models/Todo.ts`
-[x]  T005 [P] Create LocalStorage persistence wrapper and logic in `src/modules/todo/models/TodoStorage.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Create and View Tasks (Priority: P1) 🎯 MVP

**Goal**: User can visualize and add simple tasks to a list

**Independent Validation**: Verify if adding a task shows it instantly on the screen

### Implementation for User Story 1

-[x]  T006 [P] [US1] Implement primary ViewModel React Hook in `src/modules/todo/view-models/useTodoViewModel.ts` adding read and create logic.
-[x]  T007 [P] [US1] Create the visual list item component in `src/modules/todo/views/TodoItem.tsx` using `export default`
-[x]  T008 [P] [US1] Create the list wrapper UI component in `src/modules/todo/views/TodoList.tsx` using `export default`
-[x]  T009 [US1] Create the primary Container View in `src/modules/todo/views/TodoView.tsx` with a text input form (export default)
-[x]  T010 [US1] Wire the main UI `src/app/page.tsx` to render the `TodoView.tsx` component and bind `TodoStorage` execution

**Checkpoint**: At this point, User Story 1 should be fully functional and validated independently.

---

## Phase 4: User Story 2 - Mark Tasks as Completed and Delete (Priority: P1)

**Goal**: Complete task lifecycle management

**Independent Validation**: Toggle checkboxes and hit delete verifying the UI and storage accurately sync.

### Implementation for User Story 2

-[x]  T011 [P] [US2] Extend `useTodoViewModel.ts` to include `toggleTask` and `deleteTask` operations locally exposing the functions.
-[x]  T012 [P] [US2] Update `TodoStorage.ts` to support item mutation and removal array mutations.
-[x]  T013 [US2] Update `TodoItem.tsx` adding a checkbox Input and a Delete Button mapped to ViewModel callbacks.

**Checkpoint**: Tasks can now be deleted and set as visually completed.

---

## Phase 5: User Story 3 - Search and Filter Tasks (Priority: P2)

**Goal**: Easily locate tasks among large collections

**Independent Validation**: Type into a search bar or click toggle groups and see the list immediately filter.

### Implementation for User Story 3

-[x]  T014 [US3] Add filter state (`All|Active|Completed`) and search text string state to `useTodoViewModel.ts` exposing a `filteredTasks` derived array calculation.
-[x]  T015 [P] [US3] Create Search Input UI component in `src/modules/todo/views/TodoSearch.tsx` (export default)
-[x]  T016 [P] [US3] Create Filter Tabs/Buttons UI component in `src/modules/todo/views/TodoFilter.tsx` (export default)
-[x]  T017 [US3] Integrate Search and Filter components to top of `TodoView.tsx` passing down the reactive values from the ViewModel.

**Checkpoint**: All user stories should now be fully functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

-[x]  T018 Code cleanup and stylistic polish (Tailwind CSS spacing, colors, hover states) across all `/views` components.
-[x]  T019 Run final comprehensive manual testing as stipulated by `quickstart.md` validation rules.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately
- **Foundational (Phase 2)**: Depends on Phase 1
- **User Stories (Phase 3+)**: Setup and Foundation blocked
- **Polish (Final Phase)**: Blocks until all Phase 3, 4, 5 complete.

### User Story Dependencies

- **User Story 1 (P1)**: Independent execution after Foundation.
- **User Story 2 (P1)**: Extends UI and logic from US1.
- **User Story 3 (P2)**: Requires US1 and US2 visual list to practically function and test.

### Parallel Opportunities

- Foundation models setup (T004, T005) can be created simultaneously.
- UI child components like `TodoSearch.tsx` (T015) and `TodoFilter.tsx` (T016) can be built conceptually parallel to logic implementation.
- All tasks marked **[P]** indicate independent files avoiding merge conflict overlapping.

---

## Parallel Example: User Story 3

```bash
# Launch generic isolated UI views simultaneously:
Task: "Create Search Input UI component in src/modules/todo/views/TodoSearch.tsx"
Task: "Create Filter Tabs UI component in src/modules/todo/views/TodoFilter.tsx"
```

---

## Implementation Strategy

### MVP First

1. Complete Phase 1 & 2 Setup models
2. Execute Phase 3 Hook and Render lists
3. VALIDATE manually ensuring adding works.

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add US1 → Validate manually → Create MVP
3. Add US2 → Map local mutations → Validate manually
4. Add US3 → Attach search/filter derivatives → Validate manually
5. Polish aesthetics.
