# Feature Specification: Dark Theme Persistence and Logic Fix

**Feature Branch**: `005-fix-theme-persistence`
**Created**: 2026-03-27
**Status**: Draft
**Input**: "Ainda não funcionando a mudanca do tema. Continua sempre tema dark"

## User Scenarios

### User Story 1 - Reliable Theme Switching (Priority: P1)

As a user, I want the theme toggle to immediately update the visual state of the application and remember my choice across page reloads.

**Acceptance Scenarios**:
1. **Given** the application is in dark mode, **When** I click the theme toggle, **Then** the application instantly switches to light mode.
2. **Given** I have selected light mode, **When** I refresh the page, **Then** the application remains in light mode.

## Requirements

### Functional Requirements

- **FR-001**: The theme state MUST be synchronized between the React component state and the DOM `html` class.
- **FR-002**: The `applyTheme` logic MUST reliably add context-aware classes to the root element.
- **FR-003**: Persistence MUST be verified upon initial load to prevent default "Dark" overrides if the user previously chose "Light".

## Success Criteria

### Measurable Outcomes

- **SC-001**: Clicking the toggle successfully removes/adds the `.dark` class from the `html` element 100% of the time.
- **SC-002**: The application loads the correct theme from `localStorage` before the first render is perceived as "wrong" (minimizing flash of unstyled content).

## Assumptions

- We assume the previous `custom-variant` fix in `globals.css` is still necessary for Tailwind v4 but needs correct DOM manipulation to trigger.
