import { useAuth } from '../../auth/AuthContext';
import PostItem from './PostItem';

const PostsList = ({ data, manager, onLoadMore, hasMore, loading, setError }) => {
  const { user } = useAuth();

  const getUserName = (userId) => data.users.find(u => u.id == userId)?.name || 'Unknown';

  return (
    <div>
      {data.posts.map(post => {
        const postComments = data.comments.filter(c => c.postId == post.id);
        return (
          <PostItem
            key={post.id}
            post={post}
            isSelected={manager.selected.post?.id === post.id}
            onSelect={(p) => manager.setSelected(s => ({ ...s, post: p }))}
            onShowComments={(postId) => manager.setSelected(s => ({ ...s, comments: manager.selected.comments === postId ? null : postId }))}
            getUserName={getUserName}
            user={user}
            showComments={manager.selected.comments === post.id}
            comments={postComments}
            manager={manager}
            setError={setError}
          />
        );
      })}
      {!manager.isInSearchMode && hasMore && <button onClick={onLoadMore} disabled={loading}>{loading ? 'Loading...' : 'Load More Posts'}</button>}
      {!manager.isInSearchMode && !hasMore && data.posts.length > 0 && <div className="no-more-posts">No more posts to load</div>}
    </div>
  );
};

export default PostsList;