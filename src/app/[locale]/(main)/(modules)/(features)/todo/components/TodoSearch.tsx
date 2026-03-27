interface Props {
  query: string;
  setQuery: (q: string) => void;
}

export default function TodoSearch({ query, setQuery }: Props) {
  return (
    <div className="w-full relative">
      <input 
        type="text" 
        placeholder="Search tasks..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-3 pl-10 bg-white dark:bg-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
      />
      <div className="absolute left-3 top-3.5 text-gray-400">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>
  );
}
