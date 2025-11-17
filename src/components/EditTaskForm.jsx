import { Save, X } from 'lucide-react';

function EditTaskForm({
  todo,
  editText,
  setEditText,
  editPriority,
  setEditPriority,
  editCategory,
  setEditCategory,
  editDueDate,
  setEditDueDate,
  saveEdit,
  cancelEdit,
  darkMode,
  categories
}) {
  const handleSave = () => {
    saveEdit(todo.id);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    }
  };

  return (
    <div className="w-full space-y-2 sm:space-y-3">
      {/* Task Text Input */}
      <div className="flex flex-col gap-1">
        <label className={`text-xs font-bold ${
          darkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Task
        </label>
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyPress={handleKeyPress}
          className={`w-full px-3 py-2 sm:py-2.5 rounded-lg border text-sm sm:text-base font-medium ${
            darkMode 
              ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-400' 
              : 'bg-white border-gray-300 placeholder-gray-500'
          } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all`}
          placeholder="Task description..."
          autoFocus
        />
      </div>

      {/* Priority and Category Grid */}
      <div className="grid grid-cols-2 gap-2">
        {/* Priority */}
        <div className="flex flex-col gap-1">
          <label className={`text-xs font-bold ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Priority
          </label>
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value)}
            className={`px-2 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-all touch-manipulation ${
              darkMode 
                ? 'bg-gray-600 border-gray-500 text-white' 
                : 'bg-white border-gray-300'
            } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500`}
          >
            <option value="low">🔵 Low</option>
            <option value="medium">🟡 Med</option>
            <option value="high">🔴 High</option>
          </select>
        </div>

        {/* Category */}
        <div className="flex flex-col gap-1">
          <label className={`text-xs font-bold ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Category
          </label>
          <select
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value)}
            className={`px-2 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-all touch-manipulation ${
              darkMode 
                ? 'bg-gray-600 border-gray-500 text-white' 
                : 'bg-white border-gray-300'
            } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500`}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Due Date */}
      <div className="flex flex-col gap-1">
        <label className={`text-xs font-bold ${
          darkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Due Date
        </label>
        <input
          type="date"
          value={editDueDate}
          onChange={(e) => setEditDueDate(e.target.value)}
          className={`px-3 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-all touch-manipulation ${
            darkMode 
              ? 'bg-gray-600 border-gray-500 text-white' 
              : 'bg-white border-gray-300'
          } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500`}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 pt-1">
        <button
          onClick={handleSave}
          className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 transition-all duration-300 px-3 py-2.5 sm:py-2.5 touch-manipulation active:scale-95 rounded-lg shadow-lg hover:shadow-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5"
          title="Save"
          aria-label="Save"
        >
          <Save size={16} />
          <span>Save</span>
        </button>
        <button
          onClick={cancelEdit}
          className={`flex-1 transition-all duration-300 px-3 py-2.5 sm:py-2.5 touch-manipulation active:scale-95 rounded-lg font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 ${
            darkMode
              ? 'bg-gray-600 text-gray-200 hover:bg-gray-500 border border-gray-500'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300 border border-gray-300'
          }`}
          title="Cancel"
          aria-label="Cancel"
        >
          <X size={16} />
          <span>Cancel</span>
        </button>
      </div>
    </div>
  );
}

export default EditTaskForm;
