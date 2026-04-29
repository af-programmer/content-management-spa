import { useState } from 'react';
import EditItem from '../../shared/EditItem';
import DeleteItem from '../../shared/DeleteItem';
import useTodos from '../../hooks/useTodos';

const TodoItem = ({ todo, setTodos, todos, setError }) => {
  const { deleteTodo, updateTodo } = useTodos();
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleToggleClick = async () => {
    const updated = { ...todo, completed: !todo.completed };
    await updateTodo(String(todo.id), updated);
    setTodos(todos.map(t => t.id === todo.id ? updated : t));
  };

  return (
    <div className="todo-item">
      <input
        className="todo-checkbox"
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggleClick}
      />
      <span className="todo-id">#{todo.id}</span>

      <span className={`todo-title ${todo.completed ? 'completed' : ''}`}>
        {todo.title || 'No title'}
      </span>
      <EditItem
        value={editTitle}
        setValue={setEditTitle}
        onSave={async (newTitle) => {
          const updated = { ...todo, title: newTitle };
          await updateTodo(String(todo.id), updated);
          setTodos(todos.map(t => t.id === todo.id ? updated : t));
        }}
        onCancel={() => {}}
        placeholder="Edit task"
        itemId={todo.id}
      />
      <DeleteItem 
        onDelete={async () => {
          await deleteTodo(String(todo.id));
          setTodos(todos.filter(t => t.id !== todo.id));
        }}
        itemId={todo.id}
        onError={setError}
      />
    </div>
  );
};

export default TodoItem;
