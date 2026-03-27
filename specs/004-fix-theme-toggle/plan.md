# Implementation Plan: Fix Theme Toggle

**Branch**: `004-fix-theme-toggle` | **Date**: 2026-03-27 | **Spec**: [spec.md](/Users/joao.leite/mblabs/todo/specs/004-fix-theme-toggle/spec.md)
**Input**: Modify Tailwind v4 rendering engine to respect DOM class nodes over media query preferences.

## Summary

In Tailwind CSS v4, the `dark:` variant reacts exclusively to native `@media (prefers-color-scheme: dark)` preferences by default. This causes custom UI toggle buttons logic (meaning `document.documentElement.classList.add('dark')`) to be ignored by the compiler's output styling.
We simply need to register a `@custom-variant dark (&:where(.dark, .dark *));` inside `src/app/globals.css` immediately after the `@import 'tailwindcss';` statement to bind the `dark:` variants back to `.dark` DOM properties.

## Technical Context

**Language/Version**: CSS / Tailwind 4.0  
**Primary Dependencies**: Next.js, Tailwind CSS  
**Target Platform**: Web Browser  
**Project Type**: Next.js Web Application  
**Constraints**: 
1. The injection must be properly initialized into `globals.css` to override engine variants correctly.
2. ZERO automated testing (Constitution compliance).

## Constitution Check

*GATE: Passes.*
Pure CSS directive update. No automated test framework added.

## Project Structure

### Documentation
```text
specs/004-fix-theme-toggle/
├── plan.md              
├── research.md          
├── data-model.md        
├── quickstart.md        
└── tasks.md             
```

### Affected Code
```text
src/
└── app/
    └── globals.css
```
