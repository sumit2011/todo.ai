import TodoItem from './TodoItem';
import GridView from './GridView';
import KanbanView from './KanbanView';

function TodoList({ 
  filteredTodos, 
  todos,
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
  viewMode = 'list',
  density = 'comfortable'
}) {
  // Empty state
  if (filteredTodos.length === 0 && viewMode !== 'kanban') {
    return (
      <div className={`text-center py-8 sm:py-12 ${
        darkMode ? 'text-gray-400' : 'text-gray-400'
      }`}>
        <p className="text-base sm:text-lg">
          {todos.length === 0 ? 'No tasks yet. Add one to get started!' : 'No tasks in this filter'}
        </p>
      </div>
    );
  }

  const commonProps = {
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
    density
  };

  // Render based on view mode
  if (viewMode === 'grid') {
    return (
      <GridView 
        filteredTodos={filteredTodos}
        {...commonProps}
      />
    );
  }

  if (viewMode === 'kanban') {
    return (
      <KanbanView 
        todos={todos}
        {...commonProps}
      />
    );
  }

  // Default List View with density support
  const getSpacing = () => {
    switch(density) {
      case 'compact':
        return 'space-y-1';
      case 'spacious':
        return 'space-y-4';
      default: // comfortable
        return 'space-y-2';
    }
  };

  return (
    <div className={getSpacing()} data-task-list>
      {filteredTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          density={density}
          {...commonProps}
        />
      ))}
    </div>
  );
}

export default TodoList;
