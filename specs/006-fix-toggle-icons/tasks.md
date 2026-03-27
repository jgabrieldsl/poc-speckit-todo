---
description: "Tasks for Fix Theme Toggle Visuals"
---

# Tasks: Fix Theme Toggle Visuals

**Input**: Design documents from `/specs/006-fix-toggle-icons/`

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup

- [x] T001 [P] Open `src/app/[locale]/(main)/(modules)/(core)/theme/components/ThemeToggle.tsx` for SVG path surgery.

---

## Phase 2: User Story 1 - Clear Visual Feedback (Priority: P1)

**Goal**: Replace distorted paths with Heroicons standards.

- [x] T002 [US1] Remove the current "Moon" path inside the theme check logic.
- [x] T003 [US1] Remove the current "Sun" path (the "distorted" one).
- [x] T004 [US1] Inject new Heroicons SVG paths for Sun (Outline) and Moon (Solid) to maximize contrast.

---

## Phase 3: Polish & Validation

- [x] T005 [P] Build and run. Visually inspect the sun icon to ensure it's a perfect circle with rays on all sides.
