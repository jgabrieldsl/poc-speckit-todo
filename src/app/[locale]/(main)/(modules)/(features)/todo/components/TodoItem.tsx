import type { Todo } from '@todo/models/Todo';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 shadow rounded-lg hover:shadow-md transition dark:border dark:border-gray-700">
      <div className="flex items-center gap-3">
        <input 
          type="checkbox" 
          checked={todo.completed} 
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5 text-blue-500 rounded focus:ring-blue-400"
        />
        <span className={`text-lg ${todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-800 dark:text-gray-100'}`}>
          {todo.title}
        </span>
      </div>
      <button 
        onClick={() => onDelete(todo.id)}
        className="text-red-500 hover:text-red-700 bg-red-100 p-2 rounded-full transition"
        aria-label="Delete task"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}
