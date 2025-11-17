import { CheckCheck, Trash2 } from 'lucide-react';

function BulkActions({ 
  todos, 
  completedTodos, 
  toggleAllComplete, 
  clearCompleted, 
  darkMode 
}) {
  if (todos.length === 0) return null;

  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-4">
      <button
        onClick={toggleAllComplete}
        className={`px-4 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center justify-center gap-2 touch-manipulation active:scale-95 ${
          darkMode 
            ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 active:bg-gray-500' 
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
        }`}
        aria-label="Toggle all tasks"
      >
        <CheckCheck size={16} />
        <span>Toggle All</span>
      </button>
      {completedTodos > 0 && (
        <button
          onClick={clearCompleted}
          className={`px-4 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center justify-center gap-2 touch-manipulation active:scale-95 ${
            darkMode 
              ? 'bg-red-900 text-red-200 hover:bg-red-800 active:bg-red-700' 
              : 'bg-red-100 text-red-700 hover:bg-red-200 active:bg-red-300'
          }`}
          aria-label={`Clear ${completedTodos} completed tasks`}
        >
          <Trash2 size={16} />
          <span>Clear Done ({completedTodos})</span>
        </button>
      )}
    </div>
  );
}

export default BulkActions;
