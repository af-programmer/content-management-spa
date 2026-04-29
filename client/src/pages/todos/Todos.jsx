import { useState, useEffect } from 'react';
import { useAuth } from '../../auth/AuthContext';
import useTodos from '../../hooks/useTodos';
import Layout from '../../shared/Layout';
import TodosControls from './TodosControls';
import TodoItem from './TodoItem';
import useLocalStorage from '../../hooks/useLocalStorage';
import './Todos.css';

const Todos = () => {
  const { user } = useAuth();
  const { fetchUserTodos, createTodo, filterAndSort } = useTodos();
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [error, setError] = useState('');
  const [search, setSearch] = useLocalStorage('todosSearch', '');
  const [searchBy, setSearchBy] = useLocalStorage('todosSearchBy', 'title');
  const [sortBy, setSortBy] = useLocalStorage('todosSortBy', 'id');

  useEffect(() => {
    if (user?.id) {
      fetchUserTodos(user.id)
        .then(data => setTodos(data));
    }
  }, [user?.id]);

  const { filteredTodos, stats } = filterAndSort(todos, search, searchBy, sortBy);

  const addTodoWithId = async (title) => {
    try {
      // const maxId = todos.length > 0 ? Math.max(...todos.map(t => parseInt(t.id) || 0)) : 0;
      // const id = String(maxId + 1);
      const newTodoItem = {
        userId: String(user.id),
        // id: id,
        title,
        completed: false
      };
      const created = await createTodo(newTodoItem);
      setTodos([...todos, created]);
    } catch (err) {
      setError(`Failed to add task: ${err.message}`);
    }
  };

  return (
    <Layout>
      <div className="todos-content">
        {error && <div className="error-message" style={{ color: 'red', padding: '10px', marginBottom: '10px', border: '1px solid red', borderRadius: '4px' }}>{error}</div>}
        <h2 className="todos-title">My Tasks</h2>

        <TodosControls
          search={search}
          setSearch={setSearch}
          searchBy={searchBy}
          setSearchBy={setSearchBy}
          sortBy={sortBy}
          setSortBy={setSortBy}
          stats={stats}
          newTodo={newTodo}
          setNewTodo={setNewTodo}
          todos={todos}
          onAdd={addTodoWithId}
        />

        {filteredTodos.length === 0 ? (
          <div className="empty-message">{search ? 'No tasks found' : 'No tasks yet'}</div>
        ) : (
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              setTodos={setTodos}
              todos={todos}
              setError={setError}
            />
          ))
        )}
      </div>
    </Layout>
  );
};

export default Todos;
