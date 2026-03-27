# Data Model: Todo Application

## Entities

### `Todo`
Represents a single task in the application.
- `id` (string): Unique identifier (UUID or generic timestamp ID).
- `title` (string): The text content from the user.
- `completed` (boolean): Flag indicating if the task is finished.
- `createdAt` (number): Epoch timestamp marking when the task was created.

## Persistence Rules

- Stored in the browser's `localStorage` under the key `todo_items`.
- Saved as a JSON serialized string `Todo[]`.
- Read from LocalStorage immediately upon initial component mount using `useEffect`.
- Any mutation (Add, Toggle, Delete) must immediately serialize and write back to the local storage overriding the array state.
