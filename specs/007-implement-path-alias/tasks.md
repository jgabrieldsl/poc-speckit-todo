---
description: "Tasks for Implement Path Alias"
---

# Tasks: Implement Path Alias

**Input**: Design documents from `/specs/007-implement-path-alias/`

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup

- [x] T001 Open `tsconfig.json` to define mapping aliases.

---

## Phase 2: User Story 1 - Cleaner Code Maintenance (Priority: P1)

**Goal**: Configure and refactor code to use path aliases.

- [x] T002 [US1] Update `tsconfig.json` to include `@src/*`, `@todo/*`, and `@theme/*` alias mappings.
- [x] T003 [US1] [P] Refactor `src/app/[locale]/(main)/(modules)/(features)/todo/(pages)/(dashboard)/dashboard.view.tsx` to use `@todo/components/*` and `@theme/components/*`.
- [x] T004 [US1] [P] Refactor `src/app/[locale]/(main)/(modules)/(features)/todo/(pages)/(dashboard)/dashboard.view-model.ts` to use `@todo/models/*`.
- [x] T005 [US1] [P] Refactor `src/app/[locale]/(main)/(modules)/(features)/todo/(pages)/(dashboard)/page.tsx` to use `@todo/(pages)/(dashboard)/*` or local relative if simple.
- [x] T006 [US1] [P] Refactor `src/app/[locale]/(main)/(modules)/(features)/todo/components/TodoFilter.tsx` to use `@todo/(pages)/(dashboard)/*`.
- [x] T007 [US1] [P] Refactor `src/app/[locale]/(main)/(modules)/(core)/theme/components/ThemeToggle.tsx` to use `@theme/*`.

---

## Phase 3: Polish & Validation

- [x] T008 Run `npm run build` to verify all aliases resolve correctly and the project compiles.
