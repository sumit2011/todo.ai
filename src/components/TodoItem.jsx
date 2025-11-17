import { Check, Circle, Edit2, Trash2, Tag, Calendar } from 'lucide-react';
import EditTaskForm from './EditTaskForm';

function TodoItem({ 
  todo, 
  editingId, 
  editText, 
  setEditText,
  editPriority,
  setEditPriority,
  editCategory,
  setEditCategory,
  editDueDate,
  setEditDueDate,
  toggleTodo, 
  startEdit, 
  saveEdit, 
  cancelEdit, 
  deleteTodo, 
  darkMode,
  priorities,
  categories,
  isOverdue,
  isDueSoon,
  density = 'comfortable'
}) {
  const isEditing = editingId === todo.id;

  const getPadding = () => {
    switch(density) {
      case 'compact':
        return 'p-2 gap-2';
      case 'spacious':
        return 'p-5 gap-4';
      default:
        return 'p-2.5 sm:p-4 gap-2';
    }
  };

  const getTextSize = () => {
    switch(density) {
      case 'compact':
        return 'text-sm';
      case 'spacious':
        return 'text-lg';
      default:
        return 'text-sm sm:text-base';
    }
  };

  if (isEditing) {
    return (
      <div
        className={`${getPadding()} rounded-2xl transition-all duration-300 shadow-lg border-2 ${
          darkMode 
            ? 'bg-gradient-to-r from-gray-700 to-gray-800 border-indigo-500/50' 
            : 'bg-gradient-to-r from-white to-gray-50 border-indigo-300'
        }`}
      >
        <EditTaskForm
          todo={todo}
          editText={editText}
          setEditText={setEditText}
          editPriority={editPriority}
          setEditPriority={setEditPriority}
          editCategory={editCategory}
          setEditCategory={setEditCategory}
          editDueDate={editDueDate}
          setEditDueDate={setEditDueDate}
          saveEdit={saveEdit}
          cancelEdit={cancelEdit}
          darkMode={darkMode}
          categories={categories}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-start ${getPadding()} rounded-2xl transition-all duration-300 group overflow-hidden ${
        darkMode 
          ? 'bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-650 hover:to-gray-750 shadow-lg hover:shadow-xl border border-gray-600/50' 
          : 'bg-gradient-to-r from-white to-gray-50 hover:from-gray-50 hover:to-white shadow-md hover:shadow-lg border border-gray-200/50'
      } hover:scale-[1.01] ${
        isOverdue(todo.dueDate) && !todo.completed 
          ? 'ring-2 ring-red-400 shadow-red-500/20 animate-pulse' 
          : isDueSoon(todo.dueDate) && !todo.completed
          ? 'ring-2 ring-yellow-400 shadow-yellow-500/20'
          : ''
      } ${
        todo.completed 
          ? darkMode ? 'opacity-75' : 'opacity-80'
          : ''
      }`}
    >
      <button
        onClick={() => toggleTodo(todo.id)}
        className={`flex-shrink-0 transition-all duration-300 mt-1 p-1.5 rounded-full touch-manipulation hover:scale-110 active:scale-95 ${
          todo.completed
            ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/50'
            : darkMode
            ? 'bg-gray-600 text-gray-300 hover:bg-indigo-600 hover:text-white hover:shadow-lg hover:shadow-indigo-500/50'
            : 'bg-gray-100 text-gray-400 hover:bg-indigo-600 hover:text-white hover:shadow-lg hover:shadow-indigo-500/50'
        }`}
        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {todo.completed ? (
          <Check size={20} className="sm:w-5 sm:h-5" strokeWidth={3} />
        ) : (
          <Circle size={20} className="sm:w-5 sm:h-5" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap mb-1">
          <span className={`${getTextSize()} font-semibold break-words leading-snug ${
            todo.completed 
              ? 'line-through ' + (darkMode ? 'text-gray-500' : 'text-gray-400')
              : darkMode ? 'text-white' : 'bg-gradient-to-r from-gray-800 to-gray-600 text-transparent bg-clip-text'
          }`}>
            {todo.text}
          </span>
          {todo.completed && (
            <span className="px-1.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-sm">
              ✓
            </span>
          )}
          {todo.priority && (
            <span className={`px-1.5 py-0.5 rounded text-[10px] sm:text-xs font-medium border ${
              priorities[todo.priority]?.color || priorities.medium.color
            }`}>
              {priorities[todo.priority]?.label || 'Medium'}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          {todo.category && (
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold transition-all duration-300 hover:scale-105 cursor-default shadow-sm ${
              darkMode 
                ? 'bg-gradient-to-r from-indigo-500/30 to-purple-500/30 text-indigo-200 border border-indigo-400/50' 
                : 'bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border border-indigo-300'
            }`}>
              <Tag size={11} className="animate-pulse" />
              {todo.category}
            </span>
          )}
          {todo.dueDate && (
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold transition-all duration-300 hover:scale-105 cursor-default shadow-sm ${
              isOverdue(todo.dueDate) && !todo.completed
                ? 'bg-gradient-to-r from-red-500/30 to-pink-500/30 text-red-300 border border-red-400/50 animate-pulse'
                : isDueSoon(todo.dueDate) && !todo.completed
                ? 'bg-gradient-to-r from-yellow-500/30 to-orange-500/30 text-yellow-300 border border-yellow-400/50'
                : darkMode 
                ? 'bg-gradient-to-r from-gray-600/50 to-gray-700/50 text-gray-300 border border-gray-500/50' 
                : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 border border-gray-300'
            }`}>
              <Calendar size={11} className={isOverdue(todo.dueDate) && !todo.completed ? 'animate-pulse' : ''} />
              <span className="hidden sm:inline">{new Date(todo.dueDate).toLocaleDateString()}</span>
              <span className="sm:hidden">{new Date(todo.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              {isOverdue(todo.dueDate) && !todo.completed && ' 🔥'}
              {isDueSoon(todo.dueDate) && !todo.completed && !isOverdue(todo.dueDate) && ' ⚡'}
            </span>
          )}
        </div>
      </div>

      <div className="flex gap-1 sm:gap-1.5 flex-shrink-0">
        <button
          onClick={() => startEdit(todo)}
          className={`transition-all duration-300 p-1.5 sm:p-2 touch-manipulation hover:scale-110 active:scale-95 rounded-lg ${
            darkMode 
              ? 'bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 border border-blue-500/30' 
              : 'bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200'
          }`}
          title="Edit"
          aria-label="Edit task"
        >
          <Edit2 size={16} className="sm:w-[18px] sm:h-[18px]" />
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          className={`transition-all duration-300 p-1.5 sm:p-2 touch-manipulation hover:scale-110 active:scale-95 rounded-lg ${
            darkMode 
              ? 'bg-red-500/20 text-red-300 hover:bg-red-500/30 border border-red-500/30' 
              : 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
          }`}
          title="Delete"
          aria-label="Delete task"
        >
          <Trash2 size={16} className="sm:w-[18px] sm:h-[18px]" />
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
