function TodoStats({ totalTodos, activeTodos, completedTodos, darkMode }) {
  return (
    <div className={`mt-6 sm:mt-8 pt-4 sm:pt-6 border-t ${
      darkMode ? 'border-gray-700' : 'border-gray-200'
    }`}>
      <div className="grid grid-cols-3 gap-3 sm:gap-4 text-center">
        <div className={`p-3 sm:p-4 rounded-lg ${
          darkMode ? 'bg-gray-700' : 'bg-gray-50'
        }`}>
          <div className={`text-xl sm:text-2xl font-bold ${
            darkMode ? 'text-indigo-400' : 'text-indigo-600'
          }`}>
            {totalTodos}
          </div>
          <div className={`text-xs sm:text-sm ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Total
          </div>
        </div>
        <div className={`p-3 sm:p-4 rounded-lg ${
          darkMode ? 'bg-gray-700' : 'bg-gray-50'
        }`}>
          <div className={`text-xl sm:text-2xl font-bold ${
            darkMode ? 'text-blue-400' : 'text-blue-600'
          }`}>
            {activeTodos}
          </div>
          <div className={`text-xs sm:text-sm ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Active
          </div>
        </div>
        <div className={`p-3 sm:p-4 rounded-lg ${
          darkMode ? 'bg-gray-700' : 'bg-gray-50'
        }`}>
          <div className={`text-xl sm:text-2xl font-bold ${
            darkMode ? 'text-green-400' : 'text-green-600'
          }`}>
            {completedTodos}
          </div>
          <div className={`text-xs sm:text-sm ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Completed
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoStats;
