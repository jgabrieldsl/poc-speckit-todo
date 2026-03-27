# Data Model: Architecture & Theme

## Entities

### `ThemePreference`
Represents the user's selection for the application shell appearance.
- `value` (enum): `'light' | 'dark'`

## Persistence Rules

- The Theme value updates the `<html>` or `<body>` class with Tailwind's `dark` selector string.
- Persistance is stored in LocalStorage via a `useThemeViewModel` so on reload the Next.js layout reads the correct client preference.
