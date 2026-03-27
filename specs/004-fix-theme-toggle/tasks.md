---
description: "Tasks for Fix Theme Toggle Mechanism"
---

# Tasks: Fix Theme Toggle

**Input**: Design documents from `/specs/004-fix-theme-toggle/`

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup

- [x] T001 [P] Open `src/app/globals.css` to adjust base tailwind variants.

---

## Phase 2: User Story 1 - Functional Manual Override (Priority: P1)

**Goal**: Enable legacy DOM manipulation `.dark` override against Tailwind v4's media query default.

- [x] T002 [US1] Inject the instruction `@custom-variant dark (&:where(.dark, .dark *));` directly underneath `@import "tailwindcss";` inside `src/app/globals.css`.

---

## Phase 3: Polish & Validation

- [x] T003 Run `npm run dev` and click the sun/moon icon to validate that all tailwind classes prefixed with `dark:` respond immediately to the new global variant engine rules without browser reload.
