import { useState, useEffect, useMemo } from 'react';
import { Todo, TodoStorage } from '@todo/models';

export type FilterType = 'All' | 'Active' | 'Completed';

export function useDashboardViewModel() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    setTodos(TodoStorage.load());
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      TodoStorage.save(todos);
    }
  }, [todos, isInitialized]);

  const addTodo = (title: string) => {
    if (!title.trim()) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: title.trim(),
      completed: false,
      createdAt: Date.now()
    };

    setTodos(prev => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const filteredTodos = useMemo(() => {
    return todos.filter(t => {
      if (searchQuery && !t.title.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      if (filter === 'Active' && t.completed) return false;
      if (filter === 'Completed' && !t.completed) return false;
      return true;
    });
  }, [todos, filter, searchQuery]);

  return {
    todos: filteredTodos,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    addTodo,
    toggleTodo,
    deleteTodo
  };
}
