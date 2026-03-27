---
description: "Tasks for Fix Theme Logic and Persistence"
---

# Tasks: Fix Theme Toggle Persistence

**Input**: Design documents from `/specs/005-fix-theme-persistence/`

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup

- [x] T001 Open `src/app/[locale]/(main)/(modules)/(core)/theme/theme.view-model.ts` for logic refactor.

---

## Phase 2: User Story 1 - Reliable Theme Switching (Priority: P1)

**Goal**: Synchronize React state, LocalStorage, and DOM classes.

- [x] T002 [US1] Extract the `applyTheme` logic into a reactive `useEffect` that listens to the `theme` dependency.
- [x] T003 [US1] Clarify the initial load logic: Load from `localStorage` first, then OS preference if missing, then set state and immediately trigger the DOM class change once.
- [x] T004 Build and run the Next application. Check the browser inspector to verify that the `html` element's class actually changes between "" and "dark" on button click.

---

## Phase 3: Polish & Validation

- [x] T005 Verify the toggle persists across refreshes without reset.
- [x] T006 Ensure no flash of incorrect theme on reload (using standard client-side useEffect).
