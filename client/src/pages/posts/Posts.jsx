import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import usePosts from '../../hooks/usePosts';
import useComments from '../../hooks/useComments';
import useCachedApi from '../../hooks/useCachedApi';
import Layout from '../../shared/Layout';
import Search from '../../shared/Search';
import AddItem from '../../shared/AddItem';
import PostsList from './PostsList';

const Posts = () => {
  const { user } = useAuth();
  const { fetchAllComments } = useComments();
  const { cachedApiCall } = useCachedApi();
  const [data, setData] = useState({ posts: [], comments: [], users: [] });
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const manager = usePosts(data, setData, user, setError);

const handleAddPostWithId = async (title, body) => {
  await manager.addPost(title, body);
};

  const loadPosts = async (pageNum = 1, append = false) => {
    const limit = 5;
    const paginatedPosts = await manager.fetchPostsPaginated(pageNum, limit);
    const comments = await fetchAllComments();
    const users = await cachedApiCall('/users');
    setData(prev => ({
      posts: append ? [...prev.posts, ...paginatedPosts] : paginatedPosts,
      comments,
      users
    }));
    setHasMore(paginatedPosts.length === limit);
    setPage(pageNum);
    setLoading(false);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <Layout>
      <div className="posts-container">
        {error && <div className="error-message" style={{color: 'red', padding: '10px', marginBottom: '10px', border: '1px solid red', borderRadius: '4px'}}>{error}</div>}
        <h2>All Posts</h2>
        <AddItem
          value={manager.newPost.title}
          setValue={(value) => manager.setNewPost(p => ({ ...p, title: value }))}
          placeholder="Title"
          buttonText="Add"
          secondValue={manager.newPost.body}
          setSecondValue={(value) => manager.setNewPost(p => ({ ...p, body: value }))}
          secondPlaceholder="Content"
          items={data.posts}
          onAdd={handleAddPostWithId}
        />
        <Search
          search={manager.search}
          setSearch={(value) => {
            manager.setSearch(value);
            manager.handleSearch(value);
          }}
          searchBy={manager.searchBy}
          setSearchBy={manager.setSearchBy}
          options={[{ value: 'id', label: 'ID' }, { value: 'title', label: 'Title' }]}
          placeholder="Search posts..."
        />
        {manager.isSearching && <div>Searching...</div>}
        {manager.isInSearchMode && <div className="search-mode-info">Showing search results - Clear search to return</div>}
        <PostsList
          data={data} manager={manager} onLoadMore={() => loadPosts(page + 1, true)} hasMore={hasMore} loading={loading} setError={setError}
        />
      </div>
    </Layout>
  );
};

export default Posts;