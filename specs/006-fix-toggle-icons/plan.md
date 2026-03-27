# Implementation Plan: Fix Theme Toggle Visuals

**Branch**: `006-fix-toggle-icons` | **Date**: 2026-03-27 | **Spec**: [spec.md](/Users/joao.leite/mblabs/todo/specs/006-fix-toggle-icons/spec.md)

## Summary

The current `ThemeToggle.tsx` contains a distorted SVG path for the "Sun" icon (often caused by incorrect coordinate points or conflicting `viewBox` settings). 
I'll substitute these paths with the industry-standard "Heroicons" SVG definitions for Sun and Moon, which are perfectly optimized for React/Tailwind usage.

## Technical Context

**Language/Version**: React / TSX
**Primary Dependencies**: SVG standard
**Target Platform**: Browser
**Project Type**: Next.js App Router (Client Components)

## Constitution Check

*GATE: Passes.*
Pure visual asset replacement. No automated test framework added.

## Project Structure

### Affected Code
- `src/app/[locale]/(main)/(modules)/(core)/theme/components/ThemeToggle.tsx`: SVG path update.
