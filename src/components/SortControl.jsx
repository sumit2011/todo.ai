function SortControl({ sortBy, setSortBy, darkMode }) {
  return (
    <div className="mb-4">
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className={`w-full sm:w-auto px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors border touch-manipulation ${
          darkMode 
            ? 'bg-gray-700 text-gray-300 border-gray-600 focus:ring-2 focus:ring-gray-500' 
            : 'bg-gray-100 text-gray-700 border-gray-300 focus:ring-2 focus:ring-indigo-300'
        } focus:outline-none`}
        aria-label="Sort tasks"
      >
        <option value="date">📅 Sort by Date</option>
        <option value="priority">⭐ Sort by Priority</option>
        <option value="dueDate">⏰ Sort by Due Date</option>
      </select>
    </div>
  );
}

export default SortControl;
