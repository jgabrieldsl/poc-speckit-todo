# Implementation Plan: Architectural Refactor & Dark Theme

**Branch**: `002-restructure-theme` | **Date**: 2026-03-27 | **Spec**: [spec.md](/Users/joao.leite/mblabs/todo/specs/002-restructure-theme/spec.md)
**Input**: Re-organize app into deep nested modules and add Theme toggle.

## Summary

Restructure the codebase to align with an enterprise Portal architecture using the Next.js `app` directory. We will move the MVVM logic of the Todo application deeply into `[locale]/(main)/(modules)/(features)/todo/(pages)/(dashboard)` and extract its sub-components into a dedicated `components` directory. Additionally, we will introduce a new `theme` module handling Dark Mode.

## Technical Context

**Language/Version**: TypeScript  
**Primary Dependencies**: Next.js, React, Tailwind CSS  
**Storage**: LocalStorage API  
**Target Platform**: Web Browser  
**Project Type**: Next.js Web Application  
**Constraints**: 
1. Deep nested route structure (`[locale]/(main)/(modules)...`)
2. Collocated MVVM pattern (`page.tsx`, `[name].view.tsx`, `[name].view-model.tsx`, `[name].d.ts`)
3. Component isolation out of views
4. ZERO automated testing (Constitution compliance)

## Constitution Check

*GATE: Passes.*
No testing dependencies are defined. The MVVM colocation actually reinforces SOLID by explicitly separating View and ViewModel into separate files mapped strictly to the page route logically.

## Project Structure

### Documentation (this feature)

```text
specs/002-restructure-theme/
├── plan.md              # This file
├── research.md          # Architecture decisions
├── data-model.md        # Entities definition
├── quickstart.md        # How to run locally
└── tasks.md             # Implementation tasks
```

### Source Code (repository root)

```text
src/
└── app/
    └── [locale]/
        └── (main)/
            └── (modules)/
                ├── (core)/
                │   └── theme/
                │       ├── components/
                │       │   └── ThemeToggle.tsx
                │       ├── theme.d.ts
                │       └── theme.view-model.tsx
                └── (features)/
                    └── todo/
                        ├── components/
                        │   ├── TodoItem.tsx
                        │   ├── TodoList.tsx
                        │   ├── TodoFilter.tsx
                        │   └── TodoSearch.tsx
                        ├── models/
                        │   └── TodoStorage.ts
                        └── (pages)/
                            └── (dashboard)/
                                ├── page.tsx
                                ├── dashboard.d.ts
                                ├── dashboard.view-model.tsx
                                └── dashboard.view.tsx
```

**Structure Decision**: Fully conforms to the user's requested deep nesting enterprise layout. The legacy `src/modules` folder will be deleted in favor of the collocated Next.js App Router tree.

## Complexity Tracking

N/A
