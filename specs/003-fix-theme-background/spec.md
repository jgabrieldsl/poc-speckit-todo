# Feature Specification: Full-Page Dark Theme Background Consistency

**Feature Branch**: `003-fix-theme-background`
**Created**: 2026-03-27
**Status**: Draft
**Input**: The dark theme is currently only rendering inside the central application container, leaving the browser's wide margins and empty space rendered in stark white.

## User Scenarios

### User Story 1 - Immersive Dark Mode Application Canvas (Priority: P1)

As a user utilizing dark mode, I want the entire application window (including outside margins) to turn dark so that I am not blinded by leftover white bands on the sides of my screen.

**Why this priority**: A broken theme breaks immersion and causes severe accessibility/eye-strain issues in low light environments, defeating the purpose of the feature.

**Independent Validation**: By manually toggling the theme button, the entire browser window (from edge to edge) should transition smoothly to the dark palette.

**Acceptance Scenarios**:

1. **Given** I am in dark mode, **When** I look at the screen on a wide monitor, **Then** there are no white borders or un-themed margins visible.
2. **Given** I am scrolling the page, **When** I reach the bottom, **Then** the background continues downwards seamlessly in the correct dark shade without clipping.

## Requirements

### Functional Requirements

- **FR-001**: The system MUST apply global CSS variables or Tailwind base layer directives that bind the `<body />` element to the active theme palette (`bg-white dark:bg-gray-900`).
- **FR-002**: The system MUST NOT rely solely on inner container classes (e.g., `max-w-3xl`) to fill out background graphics.
- **FR-003**: The global text color for the `body` SHOULD invert alongside the background globally (`text-black dark:text-white`) to prevent text loss on unstyled stray elements.

### Key Entities

- N/A (Pure CSS/Layout layer fix)

## Success Criteria

### Measurable Outcomes

- **SC-001**: 100% of the visible viewport matches the active theme dynamically upon toggling.
- **SC-002**: Transitioning the theme background occurs without jarring full-page re-renders.

## Assumptions

- **Global Config**: Tailwind CSS exposes `@layer base` inside `globals.css` or allows styling the Next.js `<body className="...">` element inside `src/app/[locale]/layout.tsx` (or `src/app/layout.tsx` depending on how it's structured now).
