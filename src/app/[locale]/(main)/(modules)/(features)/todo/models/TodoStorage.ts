import { Todo } from './Todo';

const STORAGE_KEY = 'todo_items';

export const TodoStorage = {
  load(): Todo[] {
    if (typeof window === 'undefined') return [];

    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to load todos from local storage', e);
      return [];
    }
  },

  save(todos: Todo[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (e) {
      console.error('Failed to save todos to local storage', e);
    }
  }
};
