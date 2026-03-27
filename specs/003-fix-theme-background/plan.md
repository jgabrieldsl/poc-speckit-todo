# Implementation Plan: Fix Theme Background

**Branch**: `003-fix-theme-background` | **Date**: 2026-03-27 | **Spec**: [spec.md](/Users/joao.leite/mblabs/todo/specs/003-fix-theme-background/spec.md)
**Input**: Apply Tailwind's dark utility across the global body to fix empty margins staying white in Dark Mode.

## Summary

The `dark` CSS class is toggled accurately on the `<html>` or `<body>` element. However, there is no underlying global CSS rule assigning `dark:bg-gray-900` to the foundational layout layers. By adding a simple generic `@layer base` directive mapping the viewport canvas into `globals.css` (or `body` class directly in `layout.tsx`), the dark mode will seamlessly cover the entire screen.

## Technical Context

**Language/Version**: TypeScript  
**Primary Dependencies**: Next.js, Tailwind CSS  
**Target Platform**: Web Browser  
**Project Type**: Next.js Web Application  
**Constraints**: 
1. The global styles must not clip or conflict with nested page styling.
2. ZERO automated testing (Constitution compliance).

## Constitution Check

*GATE: Passes.*
No automated test framework added, fully respecting strict manual validation boundaries.

## Project Structure

### Documentation
```text
specs/003-fix-theme-background/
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
    └── globals.css   # Main target
    └── layout.tsx    # Secondary target if class injections are preferred
```
