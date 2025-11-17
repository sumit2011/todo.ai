import React from 'react'

function GridViewItem(
    todo,
  index,
  editingId, 
  editText, 
  setEditText,
  toggleTodo, 
  startEdit, 
  saveEdit, 
  cancelEdit, 
  deleteTodo,
  darkMode, 
  priorities,
  isOverdue,
  isDueSoon,
  density
  
) {


    const getDensityClasses = () => {
    switch(density) {
      case 'compact':
        return 'p-3 gap-2';
      case 'spacious':
        return 'p-6 gap-4';
      default: // comfortable
        return 'p-4 gap-3';
    }
  };

  const getTextSize = () => {
    switch(density) {
      case 'compact':
        return 'text-sm';
      case 'spacious':
        return 'text-lg';
      default:
        return 'text-base';
    }
  };

  return (
    <div>
        
        <div
          key={todo.id}
          style={{ animationDelay: `${index * 50}ms` }}
          className={`${getDensityClasses()} rounded-2xl transition-all duration-300 group relative overflow-hidden animate-slide-up ${
            darkMode 
              ? 'bg-gradient-to-br from-gray-700 to-gray-800 hover:from-gray-650 hover:to-gray-750 shadow-xl hover:shadow-2xl border border-gray-600/50' 
              : 'bg-gradient-to-br from-white to-gray-50 hover:from-gray-50 hover:to-white shadow-lg hover:shadow-2xl border border-gray-200/50'
          } hover:scale-[1.02] hover:-translate-y-1 ${
            isOverdue(todo.dueDate) && !todo.completed 
              ? 'ring-2 ring-red-400 shadow-red-500/20' 
              : isDueSoon(todo.dueDate) && !todo.completed
              ? 'ring-2 ring-yellow-400 shadow-yellow-500/20'
              : ''
          } ${
            todo.completed 
              ? darkMode ? 'opacity-75' : 'opacity-80'
              : ''
          }`}
        >
          {/* Status Badge & Checkbox */}
          <div className="absolute top-3 right-3 flex items-center gap-2">
            {todo.completed && (
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg animate-pulse">
                ✓ Done
              </span>
            )}
            <button
              onClick={() => toggleTodo(todo.id)}
              className={`transition-all duration-300 hover:scale-110 active:scale-95 p-1 rounded-full ${
                todo.completed
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/50'
                  : darkMode
                  ? 'bg-gray-600 text-gray-300 hover:bg-indigo-600 hover:text-white hover:shadow-lg hover:shadow-indigo-500/50'
                  : 'bg-gray-100 text-gray-400 hover:bg-indigo-600 hover:text-white hover:shadow-lg hover:shadow-indigo-500/50'
              }`}
            >
              {todo.completed ? (
                <Check size={18} strokeWidth={3} />
              ) : (
                <Circle size={18} />
              )}
            </button>
          </div>

          {/* Content */}
          <div className="pr-8">
            {editingId === todo.id ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && saveEdit(todo.id)}
                className={`w-full px-2 py-1 rounded border ${
                  darkMode 
                    ? 'bg-gray-600 border-gray-500 text-white' 
                    : 'bg-white border-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                autoFocus
              />
            ) : (
              <>
                <h3
                  className={`${getTextSize()} font-bold mb-3 break-words leading-snug ${
                    todo.completed
                      ? darkMode ? 'line-through text-gray-500' : 'line-through text-gray-400'
                      : darkMode ? 'text-white' : 'bg-gradient-to-r from-gray-800 to-gray-600 text-transparent bg-clip-text'
                  }`}
                >
                  {todo.text}
                </h3>

                {/* Priority Badge */}
                {todo.priority && (
                  <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium border mb-2 ${
                    priorities[todo.priority]?.color || priorities.medium.color
                  }`}>
                    {priorities[todo.priority]?.label || 'Medium'}
                  </span>
                )}

                {/* Category and Due Date */}
                <div className="flex flex-wrap gap-2">
                  {todo.category && (
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 hover:scale-105 cursor-default shadow-sm hover:shadow-md ${
                      darkMode 
                        ? 'bg-gradient-to-r from-indigo-500/30 to-purple-500/30 text-indigo-200 border border-indigo-400/50 hover:from-indigo-500/40 hover:to-purple-500/40 hover:border-indigo-400/70' 
                        : 'bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border border-indigo-300 hover:from-indigo-200 hover:to-purple-200 hover:border-indigo-400'
                    }`}>
                      <Tag size={13} className="animate-pulse" />
                      {todo.category}
                    </div>
                  )}
                  {todo.dueDate && (
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 hover:scale-105 cursor-default shadow-sm hover:shadow-md ${
                      isOverdue(todo.dueDate) && !todo.completed
                        ? 'bg-gradient-to-r from-red-500/30 to-pink-500/30 text-red-300 border border-red-400/50 animate-pulse hover:from-red-500/40 hover:to-pink-500/40'
                        : isDueSoon(todo.dueDate) && !todo.completed
                        ? 'bg-gradient-to-r from-yellow-500/30 to-orange-500/30 text-yellow-300 border border-yellow-400/50 hover:from-yellow-500/40 hover:to-orange-500/40'
                        : darkMode 
                        ? 'bg-gradient-to-r from-gray-600/50 to-gray-700/50 text-gray-300 border border-gray-500/50 hover:from-gray-600/60 hover:to-gray-700/60' 
                        : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 border border-gray-300 hover:from-gray-200 hover:to-gray-300'
                    }`}>
                      <Calendar size={13} className={isOverdue(todo.dueDate) && !todo.completed ? 'animate-pulse' : ''} />
                      {new Date(todo.dueDate).toLocaleDateString()}
                      {isOverdue(todo.dueDate) && !todo.completed && ' 🔥'}
                      {isDueSoon(todo.dueDate) && !todo.completed && !isOverdue(todo.dueDate) && ' ⚡'}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className={`flex gap-2 mt-4 pt-4 border-t ${
            darkMode ? 'border-gray-600/30' : 'border-gray-200/50'
          }`}>
            {editingId === todo.id ? (
              <>
                <button
                  onClick={() => saveEdit(todo.id)}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-semibold text-sm bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
                >
                  <Save size={16} />
                  <span className="hidden sm:inline">Save</span>
                </button>
                <button
                  onClick={cancelEdit}
                  className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95 ${
                    darkMode
                      ? 'bg-gray-600 text-gray-200 hover:bg-gray-500'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <X size={16} />
                  <span className="hidden sm:inline">Cancel</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => startEdit(todo)}
                  className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95 ${
                    darkMode 
                      ? 'bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 border border-blue-500/30' 
                      : 'bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200'
                  }`}
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95 ${
                    darkMode 
                      ? 'bg-red-500/20 text-red-300 hover:bg-red-500/30 border border-red-500/30' 
                      : 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                  }`}
                >
                  <Trash2 size={16} />
                </button>
              </>
            )}
          </div>
        </div>

    </div>
  )
}

export default GridViewItem