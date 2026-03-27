# Feature Specification: Fix Theme Toggle Button Functionality

**Branch**: `004-fix-theme-toggle`
**Created**: 2026-03-27
**Status**: Draft
**Input**: "O Toggle Theme não está funcionando."

## User Scenarios

### User Story 1 - Functional Manual Override (Priority: P1)

As a user with specific lighting preferences, I need the manual mode toggle button to consistently force my application into Dark Mode or Light Mode on interaction, regardless of OS settings.

**Acceptance Scenarios**:

1. **Given** I am viewing the Todo list, **When** I click the Sun/Moon toggle button, **Then** all dark/light variables update dynamically in the exact moment without refreshing the browser.
2. **Given** I have manually selected "dark", **When** I reopen the application tomorrow, **Then** the application stays effectively black.

## Requirements

### Functional Requirements

- **FR-001**: The system MUST detect the `dark` selector explicitly activated on the HTML DOM node.
- **FR-002**: The Tailwind v4 transpiler MUST be configured to respect arbitrary manual class selectors (`dark`) over strict OS media queries (`@media (prefers-color-scheme: dark)`).

### Key Entities

- N/A (Style Compiler Engine)

## Success Criteria

### Measurable Outcomes

- **SC-001**: The toggle button cleanly transitions background colors and font inversion on click with 100% reliability.
- **SC-002**: LocalStorage reads override default browser settings successfully.

## Assumptions

- **Global Config**: Tailwind CSS 4.0 may have implicitly enabled `media` query mode by default, preventing manual `class` injection from working visually. We assume adjusting the compiler's variant configurations will fix the visual silence.
