---
description: "Tasks for Background Theme Layout Fix"
---

# Tasks: Fix Theme Background

**Input**: Design documents from `/specs/003-fix-theme-background/`
**Prerequisites**: plan.md, spec.md

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup

- [x] T001 Open `src/app/globals.css` and prepare for CSS rule injection.

---

## Phase 2: User Story 1 - Immersive Dark Mode Application Canvas (Priority: P1)

**Goal**: Make the canvas background stretch fluidly in Dark Mode across the browser window.

- [x] T002 [P] [US1] Remove the static CSS hex definitions (`background-color`, `color`) from the bare `body` selector inside `src/app/globals.css`.
- [x] T003 [US1] Inject Tailwind's reactive directives: `body { @apply bg-gray-100 text-gray-900 dark:bg-gray-950 dark:text-gray-100 transition-colors duration-200; }` inside `src/app/globals.css`.

---

## Phase 3: Polish & Validation

- [x] T004 Build and run the Next application to observe whether the global `<body />` styling effectively respects the DOM's `dark` html class switch without hardcoded clashes.
