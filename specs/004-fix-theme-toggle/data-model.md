# Data Model: Tailwind Node Selectors

No database updates needed for this compiler syntax injection.

## Entities
- N/A

## Persistence Rules
- No change. LocalStorage overrides continue tracking `theme_preference = 'dark' | 'light'`. The bug relies exclusively within the CSS parsing pipeline lacking awareness of `.dark` DOM inputs.
