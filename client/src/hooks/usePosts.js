import { useState } from 'react';
import useCachedApi from './useCachedApi';
import useComments from './useComments';
import useLocalStorage from './useLocalStorage';
import Search from '../shared/Search';

const usePosts = (data, setData, user, setError) => {
  const { cachedApiCall } = useCachedApi();
  const { createComment, updateComment, deleteComment } = useComments();
  
  const [search, setSearch] = useLocalStorage('postsSearch', '');
  const [searchBy, setSearchBy] = useLocalStorage('postsSearchBy', 'title');
  const [selected, setSelected] = useLocalStorage('selectedPost', { post: null, comments: null });
  const [newPost, setNewPost] = useLocalStorage('newPostInput', { title: '', body: '' });
  const [isSearching, setIsSearching] = useState(false);
  const [isInSearchMode, setIsInSearchMode] = useState(false);
  const [newComment, setNewComment] = useLocalStorage('newCommentInput', '');
  
  const fetchPostsPaginated = async (page = 1, limit = 5) => {
    const start = (page - 1) * limit;
    return cachedApiCall(`/posts?_start=${start}&_limit=${limit}`);
  };
  
  const handleSearch = async (searchTerm) => {
    if (searchTerm.trim()) {
      setIsInSearchMode(true);
      setIsSearching(true);
      try {
        const allPosts = await cachedApiCall('/posts');
        const searchResults = Search.filter(allPosts, searchTerm, searchBy);
        setData(prev => ({ ...prev, posts: searchResults }));
      } catch (error) {
        setError('Search failed: ' + error.message);
        setData(prev => ({ ...prev, posts: [] }));
      } finally {
        setIsSearching(false);
      }
    } else if (isInSearchMode) {
      setIsInSearchMode(false);
      const posts = await fetchPostsPaginated(1);
      setData(prev => ({ ...prev, posts }));
    }
  };

  
  const addPost = async (title, body) => {
    // const allPosts = await cachedApiCall('/posts');
    // const maxId = Math.max(...allPosts.map(p => parseInt(p.id, 10)), 0);
    const created = await cachedApiCall('/posts', {
      method: 'POST', 
      body: JSON.stringify({ title, body, userId: user.id })
    });
    setData(d => ({ ...d, posts: [...d.posts, created] }));
  };

  const handleUpdatePost = async (post) => {
    try {
      const updated = await cachedApiCall(`/posts/${post.id}`, {
        method: 'PUT',
        body: JSON.stringify(post)
      });
      setData(d => ({ ...d, posts: d.posts.map(p => p.id === post.id ? updated : p) }));
    } catch (err) {
      setError('Update post failed: ' + err.message);
    }
  };

  
  const handleDeletePost = async (postId) => {
    try {
      await cachedApiCall(`/posts/${postId}`, { method: 'DELETE' });
      setData(d => ({
        ...d,
        posts: d.posts.filter(p => p.id !== postId),
        comments: d.comments.filter(c => c.postId !== postId)
      }));
    } catch (err) {
      setError('Delete post failed: ' + err.message);
    }
  };

  const handleAddComment = async (postId) => {
    if (!newComment.trim()) return;
    try {
      const created = await createComment({ postId, name: user.name, email: user.email, body: newComment });
      setData(d => ({ ...d, comments: [...d.comments, created] }));
      setNewComment('');
    } catch (err) {
      setError('Add comment failed: ' + err.message);
    }
  };

  const handleUpdateComment = async (comment) => {
    try {
      const updated = await updateComment(comment.id, comment);
      setData(d => ({ ...d, comments: d.comments.map(c => c.id === comment.id ? updated : c) }));
    } catch (err) {
      setError('Update comment failed: ' + err.message);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await deleteComment(commentId);
      setData(d => ({ ...d, comments: d.comments.filter(c => c.id !== commentId) }));
    } catch (err) {
      setError('Delete comment failed: ' + err.message);
    }
  };
  
  return { 
    fetchPostsPaginated, search, setSearch, searchBy, setSearchBy, selected, setSelected,
    newPost, setNewPost, isSearching, isInSearchMode, handleSearch, addPost, handleUpdatePost, handleDeletePost,
    newComment, setNewComment, handleAddComment, handleUpdateComment, handleDeleteComment
  };
};

export default usePosts;