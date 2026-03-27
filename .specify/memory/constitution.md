<!--
Sync Impact Report:
- Version change: 0.0.0 -> 1.0.0
- Modified principles:
  - [PRINCIPLE_1_NAME] -> Single Responsibility (SRP)
  - [PRINCIPLE_2_NAME] -> Open/Closed (OCP)
  - [PRINCIPLE_3_NAME] -> Liskov Substitution & Interface Segregation (LSP & ISP)
  - [PRINCIPLE_4_NAME] -> Dependency Inversion (DIP)
  - [PRINCIPLE_5_NAME] -> Clean Code & No Automated Tests
- Added sections: Core Principles, Code Organization & Structure, Development Workflow
- Removed sections: N/A (Replaced placeholders)
- Templates requiring updates:
  - ⚠ pending: .specify/templates/plan-template.md (Remove test implementation planning)
  - ⚠ pending: .specify/templates/spec-template.md (Remove test scenario requirements)
  - ⚠ pending: .specify/templates/tasks-template.md (Remove testing phase tasks)
- Follow-up TODOs: Update template files to strictly forbid automated test generation.
-->

# MBLabs Todo Constitution

## Core Principles

### Single Responsibility (SRP)
Each class, module, or function MUST have one, and only one, reason to change. Keeps code focused, maintainable, and prevents bloated components that are hard to understand.

### Open/Closed (OCP)
Software entities MUST be open for extension but closed for modification. Use interfaces, abstract classes, or composition to add new behavior without altering existing, working code.

### Liskov Substitution & Interface Segregation (LSP & ISP)
Derived classes MUST be perfectly substitutable for their base classes without altering the correctness of the program. Additionally, interfaces MUST be small and specific to client needs, avoiding large "fat" interfaces that force clients to implement unused methods.

### Dependency Inversion (DIP)
High-level modules MUST NOT depend on low-level modules; both MUST depend on abstractions. Abstractions MUST NOT depend on details; details MUST depend on abstractions. This decoupling is essential for a clean architecture.

### Clean Code & No Automated Tests
Code MUST be self-documenting with highly descriptive names, small focused functions, and clear formatting. **Automated tests are STRICTLY PROHIBITED.** The project relies entirely on robust typing, clear variable naming, manual QA, and maximally simple, readable code logic to ensure correctness.

## Code Organization & Structure

Code organization MUST strictly follow Clean Code principles. Directory structures should reflect the business domain, not framework technicalities. Magic strings and numbers MUST be extracted to constants. Deeply nested conditionals MUST be refactored into guard clauses or early returns.

## Development Workflow

1. Write code conforming strictly to SOLID and Clean Code principles.
2. Self-verify the structural integrity of the logic by reading it (since automated test suites are forbidden).
3. Ensure no test files (*.test.ts, *.spec.js, etc.) are included in the repository or PR.
4. Submit PR. Reviewers MUST validate descriptive naming, function sizes, SOLID adherence, and the complete absence of test code.

## Governance

This Constitution supersedes all other engineering practices and guidelines in this project. All code reviews MUST formally verify compliance with these rules. Any changes to these core principles or the inclusion of testing paradigms require a formal amendment to this document, approved by the team.

**Version**: 1.0.0 | **Ratified**: 2026-03-27 | **Last Amended**: 2026-03-27
