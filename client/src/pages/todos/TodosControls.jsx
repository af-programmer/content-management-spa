import Search from '../../shared/Search';
import AddItem from '../../shared/AddItem';

const TodosControls = ({ search, setSearch, searchBy, setSearchBy, sortBy, setSortBy, stats, newTodo, setNewTodo, todos, onAdd }) => {
  return (
    <div className="todos-controls">
      <AddItem
        value={newTodo}
        setValue={setNewTodo}
        placeholder="New task"
        buttonText="Add"
        items={todos}
        onAdd={onAdd}
      />
      
      <Search
        search={search}
        setSearch={setSearch}
        searchBy={searchBy}
        setSearchBy={setSearchBy}
        options={[
          { value: 'id', label: 'Search by ID' },
          { value: 'title', label: 'Search by Title' },
          { value: 'completed', label: 'Search by Status' }
        ]}
        placeholder={searchBy === 'completed' ? 'completed / pending' : 'Search...'}
      />

      <select className="control-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="id">Sort by ID</option>
        <option value="title">Sort by Title</option>
        <option value="completed">Sort by Status</option>
      </select>

      {search && <div className="search-info">Found {stats.found} of {stats.total} tasks</div>}
    </div>
  );
};

export default TodosControls;
