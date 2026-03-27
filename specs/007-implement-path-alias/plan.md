# Implementation Plan: Path Alias Configuration and Refactoring

**Branch**: `007-implement-path-alias` | **Date**: 2026-03-27 | **Spec**: [spec.md](/Users/joao.leite/mblabs/todo/specs/007-implement-path-alias/spec.md)

## Summary

The current project uses relative imports (`../../`) which are difficult to maintain in a deep directory structure. 
I will configure TypeScript aliases in `tsconfig.json` and refactor the codebase to use:
- `@/*` -> `./src/*` (Current default)
- `@todo/*` -> `./src/app/[locale]/(main)/(modules)/(features)/todo/*`
- `@theme/*` -> `./src/app/[locale]/(main)/(modules)/(core)/theme/*`
- `@shared/*` -> `./src/components/*` (Or similar shared logic)

## Technical Context

**Language/Version**: TypeScript 5+
**Primary Dependencies**: Next.js
**Target Platform**: Node.js/Browser
**Project Type**: Next.js Web App
**Constraints**: 
1. Avoid circular dependencies.
2. Ensure aliases are correctly resolved by Next.js/Turbopack.
3. ZERO automated testing (Constitution compliance).

## Constitution Check

*GATE: Passes.*
Pure architectural refactoring via configuration and code replacement. No automated test framework added.

## Project Structure

### Affected Code
- `tsconfig.json`: Mapping definition.
- `src/**/*.tsx`, `src/**/*.ts`: Import refactoring.

## Research Findings

- Next.js automatically respects `compilerOptions.paths` in `tsconfig.json`.
- The `@` alias is already configured for `./src/*`.
- Logical aliases like `@todo` will significantly shorten imports in nested views (e.g., from `../../../../(features)/todo/...` to `@todo/...`).
