---
description: "Task list for Architectural Refactor & Dark Theme"
---

# Tasks: Architectural Refactor & Dark Theme

**Input**: Design documents from `/specs/002-restructure-theme/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Validation**: Manual architectural validation tracking files relocation, and functional UX validation for Dark Mode. NO AUTOMATIC TESTS INVOLVED.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparing deep nested folder structure.

- [x] T001 [P] Create full deep directory structure for the core theme `src/app/[locale]/(main)/(modules)/(core)/theme/components/` and the new Next route `src/app/[locale]/(main)/(modules)/(features)/todo/(pages)/(dashboard)/`.
- [x] T002 [P] Create UI components directory at `src/app/[locale]/(main)/(modules)/(features)/todo/components/` and `../models/`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure routing prep.

- [x] T003 Move `src/modules/todo/models/TodoStorage.ts` and `Todo.ts` to `src/app/[locale]/(main)/(modules)/(features)/todo/models/`.
- [x] T004 Move `src/app/page.tsx` out of the way to allow deeper routing without conflicts.

**Checkpoint**: Core domain objects are relocated to standard destination without View entanglement.

---

## Phase 3: User Story 2 - Consistent Enterprise Navigation (Priority: P1)

**Goal**: Apply deep MVVM enterprise architecture for the Todo feature without breaking functionality.

**Independent Validation**: Check repository tree and confirm 100% of MVVM files live inside `(pages)/(dashboard)/` and UI pieces live in `components/`. Ensure `npx next build` succeeds.

### Implementation for User Story 2

- [x] T005 [P] [US2] Move `TodoItem`, `TodoList`, `TodoFilter`, `TodoSearch` currently mapped at `src/modules/todo/views/` into `src/app/[locale]/(main)/(modules)/(features)/todo/components/`.
- [x] T006 [P] [US2] Create `dashboard.d.ts` type exports file inside `src/app/[locale]/(main)/(modules)/(features)/todo/(pages)/(dashboard)/` holding page-level UI Prop contracts.
- [x] T007 [US2] Rename and relocate `useTodoViewModel.ts` to `src/app/[locale]/(main)/(modules)/(features)/todo/(pages)/(dashboard)/dashboard.view-model.ts`, updating its relative Model imports.
- [x] T008 [US2] Rename and relocate `TodoView.tsx` to `dashboard.view.tsx` directly alongside the ViewModel, fixing its component paths to point to `../../components/`.
- [x] T009 [US2] Create Next.js server entry point `page.tsx` rendering the `<DashboardView />` wrapper.
- [x] T010 [P] [US2] Safely delete legacy `src/modules/` root directory to prevent IDE confusion and duplication.

**Checkpoint**: Architecture conforms entirely to MVVM pattern under App Router nested paths.

---

## Phase 4: User Story 1 - Toggle Application Theme (Priority: P1)

**Goal**: Give the user a standard Dark/Light toggle option natively supported by Tailwind.

**Independent Validation**: Toggle a button to swap class `<html class="dark">` and observe the transition in UI layout manually.

### Implementation for User Story 1

- [x] T011 [P] [US1] Create `theme.view-model.ts` inside `src/app/[locale]/(main)/(modules)/(core)/theme/` managing 'dark' HTML class insertion and LocalStorage persistence logic.
- [x] T012 [P] [US1] Create the primary interactive `ThemeToggle.tsx` ui component in `theme/components/` binding to the ViewModel.
- [x] T013 [US1] Export the `ThemeToggle` component implicitly and import it into `dashboard.view.tsx` header for the user to reach.

**Checkpoint**: Theme engine injected correctly inside the Core module footprint and functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Aesthetics and Cleanup.

- [x] T014 Adjust Tailwind dark properties (`dark:bg-gray-900 dark:text-gray-100`) directly inside `TodoItem.tsx`, `TodoView.tsx` wrapping backgrounds for contrast.
- [x] T015 Final `npx next build` to guarantee deep App Router routes resolve cleanly (`/en/` space constraints).

---

## Dependencies & Execution Order

### User Story Dependencies

- **User Story 2 (P1)**: Executes first to tear down the old system and set up the foundation.
- **User Story 1 (P1)**: Modifies the new Dashboard View; strictly depends on US2 files having been moved already to avoid merge chaos.

### MVP First

1. Complete Phase 3 Relocations.
2. Ensure base TS compilation works natively.
3. Validate `/todo` path locally.
4. Implement Theme Toggling logic.
