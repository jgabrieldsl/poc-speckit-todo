# Implementation Plan: Fix Theme Logic and Persistence

**Branch**: `005-fix-theme-persistence` | **Date**: 2026-03-27 | **Spec**: [spec.md](/Users/joao.leite/mblabs/todo/specs/005-fix-theme-persistence/spec.md)

## Summary

The current `useThemeViewModel.ts` implementation has a race condition or sync failure. The `applyTheme` method is defined as a side effect within the `toggleTheme` closure, but it's not reactive to the `theme` state in a robust way that ensures the DOM is always in sync with React's internal state on every re-render or initial load.
I will refactor the `useThemeViewModel` to use a dedicated `useEffect` that listens to `theme` state changes and applies them directly to `document.documentElement`, ensuring persistence and React state are always one source of truth.

## Technical Context

**Language/Version**: TypeScript 5+ / React 19 / Next 16
**Primary Dependencies**: Next.js, LocalStorage
**Target Platform**: Web Browser
**Project Type**: Next.js App Router (Client Components)
**Constraints**: 
1. Maintain MVVM separation.
2. ZERO automated testing (Constitution compliance).

## Constitution Check

*GATE: Passes.*
Pure logic fix in local state and DOM manipulation. No automated test framework added.

## Project Structure

### Affected Code
- `src/app/[locale]/(main)/(modules)/(core)/theme/theme.view-model.ts`: Central logic update.
- `src/app/layout.tsx`: Verify the `html` element can be targeted by client-side standard DOM APIs.

## Research Findings

- Tailwind v4 `dark:` variants with `@custom-variant` still require the `.dark` class to exist on the `<html>` or `<body>` element.
- The `useThemeViewModel` needs to ensure that the class is applied immediately after the state updates.
- Using `useEffect` bound to the `theme` dependency is the correct React pattern for manual DOM side effects.
