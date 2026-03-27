# Feature Specification: Path Aliasing Refactoring

**Feature Branch**: `007-implement-path-alias`
**Created**: 2026-03-27
**Status**: Draft
**Input**: "Utilize alias @src @todo etc... Escolhe o que for melhor, mas não use from \".../.../...\""

## User Scenarios

### User Story 1 - Cleaner Code Maintenance (Priority: P1)

As a developer, I want to use absolute path aliases (e.g., `@src`, `@todo`) instead of relative paths (e.g., `../../../../`) so that my code is easier to read, refactor, and move between directories without breaking imports.

**Acceptance Scenarios**:
1. **Given** a component deep in the directory tree, **When** I import a shared utility, **Then** I use `@src/...` or `@todo/...` instead of multiple `../` segments.
2. **Given** I move a file to a different directory level, **When** I use path aliases, **Then** the imports do not break.

## Requirements

### Functional Requirements

- **FR-001**: Configure the TypeScript compiler to resolve path aliases starting with `@`.
- **FR-002**: Map `@src/*` to the `src/*` directory.
- **FR-003**: Map `@todo/*` (or similar logical modules) to their respective deep portal locations to simplify specific feature imports.
- **FR-004**: Refactor existing files to use these new aliases, eliminating all "relative-hell" (`../../`) imports.

## Success Criteria

### Measurable Outcomes

- **SC-001**: 100% of internal imports in the `src` directory use aliases where a relative path would exceed 1 level of depth.
- **SC-002**: The project builds and runs successfully with zero import errors using the new configuration.

## Assumptions

- We will focus on `@src` as the base and potentially `@core`, `@todo`, `@theme` for major logical segments to provide the most ergonomic development experience.
