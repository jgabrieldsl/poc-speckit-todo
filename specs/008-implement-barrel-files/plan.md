# Implementation Plan: Implement Barrel Files (index.ts)

**Branch**: `008-implement-barrel-files` | **Date**: 2026-03-27 | **Spec**: [spec.md](/Users/joao.leite/mblabs/todo/specs/008-implement-barrel-files/spec.md)

## Summary

In parallel with our custom path aliasing strategy, we will introduce `index.ts` files (barrel files) to group exports by their logical subdirectory. This will transform our multi-line import blocks into single, clean, curly-brace declarations. 
I will implement this for the `todo` and `theme` modules.

## Technical Context

**Language/Version**: TypeScript 5+
**Primary Dependencies**: Next.js
**Target Platform**: Node.js/Browser
**Project Type**: Next.js Web App

## Affected Code
- `src/app/[locale]/(main)/(modules)/(features)/todo/components/` (New `index.ts`)
- `src/app/[locale]/(main)/(modules)/(features)/todo/models/` (New `index.ts`)
- `src/app/[locale]/(main)/(modules)/(core)/theme/components/` (New `index.ts`)

## Research Findings

- Next.js Turbopack resolves `index.ts` automatically when a directory is targeted.
- Combining path aliases (`@todo/components`) with barrel files leads to the cleanest possible import syntax: `import { TodoList, TodoFilter } from '@todo/components'`.
