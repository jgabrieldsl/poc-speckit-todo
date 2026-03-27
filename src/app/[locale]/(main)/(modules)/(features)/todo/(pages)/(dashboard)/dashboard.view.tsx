'use client';

import { useState } from 'react';
import { useDashboardViewModel } from './dashboard.view-model';
import { TodoList, TodoSearch, TodoFilter } from '@todo/components';
import { ThemeToggle } from '@theme/components';

export default function DashboardView() {
  const { 
    todos, 
    filter, 
    setFilter, 
    searchQuery, 
    setSearchQuery, 
    addTodo, 
    toggleTodo, 
    deleteTodo 
  } = useDashboardViewModel();

  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      addTodo(newTaskTitle);
      setNewTaskTitle('');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 flex flex-col gap-6 transition-colors min-h-screen">
      <div className="flex justify-end pt-4">
        <ThemeToggle />
      </div>
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">Todo Manager</h1>
        <p className="text-gray-500 dark:text-gray-400">Keep track of your daily tasks</p>
      </div>

      <form onSubmit={handleAdd} className="flex gap-2 shadow-sm">
        <input 
          type="text" 
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 p-4 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg transition-colors"
        />
        <button 
          type="submit"
          className="px-6 bg-blue-600 dark:bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition shadow"
        >
          Add
        </button>
      </form>

      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50 dark:bg-gray-800 p-2 rounded-lg border border-gray-100 dark:border-gray-700 transition-colors">
        <div className="w-full sm:w-1/2">
          <TodoSearch query={searchQuery} setQuery={setSearchQuery} />
        </div>
        <div className="w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <TodoFilter filter={filter} setFilter={setFilter} />
        </div>
      </div>

      <div className="mt-2">
        <TodoList 
          todos={todos} 
          onToggle={toggleTodo} 
          onDelete={deleteTodo} 
        />
      </div>
    </div>
  );
}
