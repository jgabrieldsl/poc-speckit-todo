# Research: Tailwind v4 Dark Mode Class Strategy

### Decision: `@custom-variant dark` in `globals.css`
**Rationale**: Version 4 of Tailwind stripped `tailwind.config.js` in favor of generic CSS parsing. By default it uses `prefers-color-scheme`. The Tailwind Official v4 documentation explicitly defines binding to HTML classes rather than OS-level features through custom variants:
```css
@custom-variant dark (&:is(.dark *));
/* or broadly used: */
@custom-variant dark (&:where(.dark, .dark *));
```
This syntax hooks any `dark:` prefixed utility to exactly match a direct `.dark` HTML tag logic instead of reacting only to the user's OS generic theme.

### Alternatives considered:
- Reverting to Tailwind v3 format. Obviously deprecated.
- Doing `body.dark` hardcodes. Inflexible and disables tailwind syntax entirely. We will apply the standard `@custom-variant` technique.
