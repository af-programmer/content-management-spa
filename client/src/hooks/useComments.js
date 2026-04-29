import useCachedApi from './useCachedApi';

const useComments = () => {
  const { cachedApiCall, loading, error } = useCachedApi();
  
  const fetchAllComments = () => cachedApiCall('/comments');
  
  const createComment = async (commentData) => {
    const comments = await cachedApiCall('/comments');
    const maxId = Math.max(...comments.map(c => parseInt(c.id)), 0);
    return cachedApiCall('/comments', {
      method: 'POST',
      body: JSON.stringify({ ...commentData, id: (maxId + 1).toString() })
    });
  };
  
  const updateComment = (commentId, commentData) => cachedApiCall(`/comments/${commentId}`, {
    method: 'PUT', body: JSON.stringify(commentData)
  });
  
  const deleteComment = (commentId) => cachedApiCall(`/comments/${commentId}`, {
    method: 'DELETE'
  });
  
  return { fetchAllComments, createComment, updateComment, deleteComment, loading, error };
};

export default useComments;