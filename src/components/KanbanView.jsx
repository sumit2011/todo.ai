import { Check, Circle, Edit2, Save, X, Trash2, Tag, Calendar, Clock, CheckCircle, Play } from 'lucide-react';

function KanbanView({ 
  todos,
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
}) {
  const getDensityClasses = () => {
    switch(density) {
      case 'compact':
        return 'p-2 gap-2 text-sm';
      case 'spacious':
        return 'p-4 gap-3 text-base';
      default: // comfortable
        return 'p-3 gap-2 text-sm';
    }
  };

  // Group todos by status
  const todoTasks = todos.filter(t => !t.completed);
  const completedTasks = todos.filter(t => t.completed);
  
  // Further categorize active tasks
  const overdueTasks = todoTasks.filter(t => isOverdue(t.dueDate));
  const dueSoonTasks = todoTasks.filter(t => isDueSoon(t.dueDate) && !isOverdue(t.dueDate));
  const normalTasks = todoTasks.filter(t => !isOverdue(t.dueDate) && !isDueSoon(t.dueDate));

  const columns = [
    { 
      id: 'overdue', 
      title: 'Overdue', 
      tasks: overdueTasks, 
      icon: Clock,
      color: darkMode ? 'bg-red-900/30 border-red-700' : 'bg-red-50 border-red-200',
      headerColor: 'text-red-600'
    },
    { 
      id: 'dueSoon', 
      title: 'Due Soon', 
      tasks: dueSoonTasks, 
      icon: Play,
      color: darkMode ? 'bg-yellow-900/30 border-yellow-700' : 'bg-yellow-50 border-yellow-200',
      headerColor: 'text-yellow-600'
    },
    { 
      id: 'todo', 
      title: 'To Do', 
      tasks: normalTasks, 
      icon: Circle,
      color: darkMode ? 'bg-blue-900/30 border-blue-700' : 'bg-blue-50 border-blue-200',
      headerColor: 'text-blue-600'
    },
    { 
      id: 'completed', 
      title: 'Completed', 
      tasks: completedTasks, 
      icon: CheckCircle,
      color: darkMode ? 'bg-green-900/30 border-green-700' : 'bg-green-50 border-green-200',
      headerColor: 'text-green-600'
    }
  ];

  const renderTask = (todo) => (
    <div
      key={todo.id}
      className={`${getDensityClasses()} rounded-lg transition-all duration-200 group ${
        darkMode 
          ? 'bg-gray-700 hover:bg-gray-650' 
          : 'bg-white hover:bg-gray-50 shadow-sm hover:shadow-md'
      }`}
    >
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
          <div className="flex items-start justify-between gap-2 mb-2">
            <p
              className={`flex-1 break-words ${
                todo.completed
                  ? darkMode ? 'line-through text-gray-500' : 'line-through text-gray-400'
                  : darkMode ? 'text-white' : 'text-gray-800'
              }`}
            >
              {todo.text}
            </p>
            <button
              onClick={() => toggleTodo(todo.id)}
              className="flex-shrink-0 text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              {todo.completed ? (
                <Check size={16} className="text-green-600" />
              ) : (
                <Circle size={16} />
              )}
            </button>
          </div>

          {/* Priority Badge */}
          {todo.priority && (
            <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium border mb-2 ${
              priorities[todo.priority]?.color || priorities.medium.color
            }`}>
              {priorities[todo.priority]?.label || 'Medium'}
            </span>
          )}

          {/* Metadata */}
          <div className="space-y-1 mb-2">
            {todo.category && (
              <div className={`text-xs flex items-center gap-1 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                <Tag size={10} />
                {todo.category}
              </div>
            )}
            {todo.dueDate && (
              <div className={`text-xs flex items-center gap-1 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                <Calendar size={10} />
                {new Date(todo.dueDate).toLocaleDateString()}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-1 pt-2 border-t border-gray-600/20">
            {editingId === todo.id ? (
              <>
                <button
                  onClick={() => saveEdit(todo.id)}
                  className="flex-1 text-green-600 hover:text-green-700 transition-colors p-1"
                >
                  <Save size={14} className="mx-auto" />
                </button>
                <button
                  onClick={cancelEdit}
                  className="flex-1 text-gray-500 hover:text-gray-700 transition-colors p-1"
                >
                  <X size={14} className="mx-auto" />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => startEdit(todo)}
                  className={`flex-1 transition-colors p-1 rounded ${
                    darkMode ? 'text-blue-400 hover:bg-blue-900/30' : 'text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  <Edit2 size={14} className="mx-auto" />
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className={`flex-1 transition-colors p-1 rounded ${
                    darkMode ? 'text-red-400 hover:bg-red-900/30' : 'text-red-500 hover:bg-red-50'
                  }`}
                >
                  <Trash2 size={14} className="mx-auto" />
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" data-task-list>
      {columns.map(column => {
        const Icon = column.icon;
        return (
          <div key={column.id} className="flex flex-col">
            {/* Column Header */}
            <div className={`${column.color} border rounded-lg p-3 mb-3`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon size={18} className={column.headerColor} />
                  <h3 className={`font-semibold ${column.headerColor}`}>
                    {column.title}
                  </h3>
                </div>
                <span className={`text-sm font-bold ${column.headerColor}`}>
                  {column.tasks.length}
                </span>
              </div>
            </div>

            {/* Column Tasks */}
            <div className="space-y-2 flex-1">
              {column.tasks.length === 0 ? (
                <div className={`text-center py-8 text-sm ${
                  darkMode ? 'text-gray-500' : 'text-gray-400'
                }`}>
                  No tasks
                </div>
              ) : (
                column.tasks.map(renderTask)
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default KanbanView;
