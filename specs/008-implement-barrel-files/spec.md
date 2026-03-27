# Feature Specification: Barrel File Implementation

**Feature Branch**: `008-implement-barrel-files`
**Created**: 2026-03-27
**Status**: Draft
**Input**: "aplique um index para os componentes, hooks, sla, ta muito feio. um barrel fill, please."

## User Scenarios

### User Story 1 - Simplified Module Exports (Priority: P1)

As a developer, I want to import multiple related entities (components, models, view-models) from a single directory using index files (barrels) so that my import blocks are concise and visually organized.

**Acceptance Scenarios**:
1. **Given** a directory with multiple components, **When** I add an `index.ts`, **Then** I should be able to import all of them via `import { A, B } from './directory'`.
2. **Given** a feature module, **When** I use barrel files, **Then** my view files should have 50% fewer import lines on average.

## Requirements

### Functional Requirements

- **FR-001**: Create `index.ts` files in logical subdirectories (`components`, `models`, `views`).
- **FR-002**: Export all relevant public members from these directories through the `index.ts`.
- **FR-003**: Refactor internal and external imports to consume these barrel files, further cleaning up the codebase alongside the path alias system.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Every directory containing more than 2 related exports has an `index.ts` file.
- **SC-002**: The project passes a full `npm run build` after refactoring.

## Assumptions

- We will maintain the path alias configuration alongside barrels (e.g., `@todo/components` will resolve to the barrel file).
