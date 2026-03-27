import type { FilterType } from '@todo/(pages)/(dashboard)/dashboard.view-model';

interface Props {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
}

export default function TodoFilter({ filter, setFilter }: Props) {
  const options: FilterType[] = ['All', 'Active', 'Completed'];

  return (
    <div className="flex gap-2">
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => setFilter(opt)}
          className={`px-4 py-2 rounded-lg font-medium transition ${filter === opt ? 'bg-blue-500 text-white shadow-md' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
