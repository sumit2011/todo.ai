import { Check, Circle, Edit2, Save, X, Trash2, Tag, Calendar } from 'lucide-react';
import GridViewItem from './GridViewItem';

function GridView({ 
  filteredTodos, 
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


  const commonProps ={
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

  }
  

  return (
    <div className={`grid grid-cols-1 ${
      density === 'compact' ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'
    } gap-4 sm:gap-5 md:gap-6`} data-task-list>
{
  filteredTodos.map((todo,index)=>(
    <GridViewItem
    todo = {todo}
    index = {index}
        {...commonProps}
      />
  ))
} 
    </div>
  );
}

export default GridView;
