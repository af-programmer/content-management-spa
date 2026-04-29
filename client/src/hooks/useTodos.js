import useCachedApi from './useCachedApi';
import Search from '../shared/Search';

const useTodos = () => {
  const { cachedApiCall, loading, error } = useCachedApi();
  
  const filterAndSort = (todos, search, searchBy, sortBy) => {
    const filteredTodos = todos
      .filter(t => {
        if (!search.trim()) return true;
        const term = search.toLowerCase();
        if (searchBy === 'id') return t.id.toString().includes(term);
        if (searchBy === 'title') return t.title.toLowerCase().includes(term);
        if (searchBy === 'completed') {
          return ['completed', 'true'].includes(term) ? t.completed :
            ['pending', 'false'].includes(term) ? !t.completed : false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'id') return Number(a.id) - Number(b.id);
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        if (sortBy === 'completed') return Number(a.completed) - Number(b.completed);
        return 0;
      });

    const completed = todos.filter(t => t.completed).length;
    const stats = {
      completed,
      pending: todos.length - completed,
      total: todos.length,
      found: filteredTodos.length
    };

    return { filteredTodos, stats };
  };
  
  const fetchUserTodos = (userId) => cachedApiCall(`/todos?userId=${userId}`);
  
  const searchTodos = async (userId, searchTerm, searchBy = 'title') => {
    const allTodos = await cachedApiCall(`/todos?userId=${userId}`);
    return Search.filter(allTodos, searchTerm, searchBy);
  };
  
  const createTodo = async (todoData) => {
    return cachedApiCall('/todos', {
      method: 'POST',
      body: JSON.stringify({ ...todoData, userId: String(todoData.userId) })
    });
  };
  
  const updateTodo = (todoId, todoData) => cachedApiCall(`/todos/${todoId}`, {
    method: 'PUT', body: JSON.stringify(todoData)
  });
  
  const deleteTodo = (todoId) => cachedApiCall(`/todos/${todoId}`, {
    method: 'DELETE'
  });
  
  return { fetchUserTodos, searchTodos, createTodo, updateTodo, deleteTodo, filterAndSort, loading, error };
};

export default useTodos;
