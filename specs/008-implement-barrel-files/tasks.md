---
description: "Tasks for Implement Barrel Files"
---

# Tasks: Implement Barrel Files

**Input**: Design documents from `/specs/008-implement-barrel-files/`

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup

- [x] T001 Open `src/app/[locale]/(main)/(modules)/(features)/todo/` and identify target subdirectories for barrels.

---

## Phase 2: User Story 1 - Simplified Module Exports (Priority: P1)

**Goal**: Implement index files in components, models, and views.

- [x] T002 [US1] Create `src/app/[locale]/(main)/(modules)/(features)/todo/components/index.ts` exporting all UI components.
- [x] T003 [US1] Create `src/app/[locale]/(main)/(modules)/(features)/todo/models/index.ts` exporting `Todo` and `TodoStorage`.
- [x] T004 [US1] Create `src/app/[locale]/(main)/(modules)/(core)/theme/components/index.ts` exporting `ThemeToggle`.
- [x] T005 [US1] Refactor imports in `dashboard.view.tsx` to use `{ list }` syntax via aliases/barrels.
- [x] T006 [US1] Refactor imports in `dashboard.view-model.ts` to use `{ list }` syntax via aliases/barrels.

---

## Phase 3: Polish & Validation

- [x] T007 Run `npm run build` to verify every barrel is resolved correctly.
