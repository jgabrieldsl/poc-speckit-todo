# Feature Specification: Fix Theme Toggle Visual Assets

**Feature Branch**: `006-fix-toggle-icons`
**Created**: 2026-03-27
**Status**: Draft
**Input**: "o icone do sol está zuado" (The sun icon is broken/distorted)

## User Scenarios

### User Story 1 - Clear Visual Feedback (Priority: P1)

As a user, I want the theme toggle icon to be crisp, recognizable, and properly symmetrical so that I can easily identify what the button does.

**Acceptance Scenarios**:
1. **Given** the application is in dark mode, **When** I see the toggle, **Then** it shows a clear, non-distorted sun icon to indicate switching to light mode.
2. **Given** the application is in light mode, **When** I see the toggle, **Then** it shows a clear moon icon to indicate switching to dark mode.

## Requirements

### Functional Requirements

- **FR-001**: Replace the manually crafted or broken SVGs with standard Heroicons or equivalent high-quality, lightweight SVG paths.
- **FR-002**: Ensure the SVGs have proper `viewBox` and sizing attributes to prevent distortion.

## Success Criteria

### Measurable Outcomes

- **SC-001**: The sun icon is perfectly symmetrical with no overlapping or clipped paths.
- **SC-002**: Icons remain sharp across different zoom levels and screen resolutions.

## Assumptions

- We will use standard SVG paths for Sun/Moon from verified libraries to ensure visual quality.
