function FilterControls({ 
  filter, 
  setFilter, 
  sortBy, 
  setSortBy, 
  darkMode, 
  totalTodos, 
  activeTodos, 
  completedTodos 
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-2 mb-4 items-stretch sm:items-center">
      <div className="flex gap-2 flex-1">
        <button
          onClick={() => setFilter('all')}
          className={`flex-1 sm:flex-none px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all touch-manipulation active:scale-95 ${
            filter === 'all'
              ? 'bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-300'
              : darkMode
              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 active:bg-gray-500'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
          }`}
          aria-label="Show all tasks"
        >
          All <span className="font-bold">({totalTodos})</span>
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`flex-1 sm:flex-none px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all touch-manipulation active:scale-95 ${
            filter === 'active'
              ? 'bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-300'
              : darkMode
              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 active:bg-gray-500'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
          }`}
          aria-label="Show active tasks"
        >
          Active <span className="font-bold">({activeTodos})</span>
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`flex-1 sm:flex-none px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all touch-manipulation active:scale-95 ${
            filter === 'completed'
              ? 'bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-300'
              : darkMode
              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 active:bg-gray-500'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
          }`}
          aria-label="Show completed tasks"
        >
          Done <span className="font-bold">({completedTodos})</span>
        </button>
      </div>

      <div className="flex gap-2 w-full sm:w-auto">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className={`flex-1 sm:flex-none px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors border touch-manipulation ${
            darkMode 
              ? 'bg-gray-700 text-gray-300 border-gray-600 focus:ring-2 focus:ring-gray-500' 
              : 'bg-gray-100 text-gray-700 border-gray-300 focus:ring-2 focus:ring-indigo-300'
          } focus:outline-none`}
          aria-label="Sort tasks"
        >
          <option value="date">📅 By Date</option>
          <option value="priority">⭐ By Priority</option>
          <option value="dueDate">⏰ By Due Date</option>
        </select>
      </div>
    </div>
  );
}

export default FilterControls;
