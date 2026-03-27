# Quickstart

To validate the completion of the toggle bugfix manually:

1. Validate dependencies and run `npm run dev` in your terminal.
2. Open `http://localhost:3000/en/todo`.
3. Tap the Dark Mode Toggle button. You should instantly notice the `<html class="dark">` injecting its CSS classes across every interface asset (`dark:...`).
4. Flip the theme a few times to test visual speed.
5. Refresh the page to verify LocalStorage keeps triggering it automatically on load.
