# Research: Tailwind Global Modifiers

### Decision: Modify `globals.css` `@layer base` or Next.js `layout.tsx` background classes
**Rationale**: In Tailwind, adding `body { @apply bg-slate-50 text-gray-900 dark:bg-[#0f172a] dark:text-gray-100; }` inside `globals.css` (or setting equivalent `bg-slate-50 dark:bg-slate-900` classes directly on the React `<body />` element) naturally sets the canonical canvas color behind the application payload. This guarantees 100% viewport coverage.

### Alternatives considered:
- Letting Javascript calculate viewports (horrendous UX flicker).
- Setting `h-screen w-screen` on the specific container `DashboardView`. It wouldn't propagate properly if the user scrolls and the list overflows. Altering the `body` is the robust Next.js method.
