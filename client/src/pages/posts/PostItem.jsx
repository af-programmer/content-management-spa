import EditItem from '../../shared/EditItem';
import DeleteItem from '../../shared/DeleteItem';
import CommentsSection from './CommentsSection';

const PostItem = ({ post, isSelected, onSelect, onShowComments, getUserName, user, showComments, comments, manager, setError }) => {

  return (
    <div className={`post-item ${isSelected ? 'selected' : ''}`}>
      <div className="post-header">
        <span className="post-id">#{post.id}</span>
        <span className="post-title">{post.title}</span>
        <span className="post-author">by {getUserName(post.userId)}</span>
        <div className="post-actions">
          <button onClick={() => onSelect(isSelected ? null : post)}>
            {isSelected ? 'Hide' : 'Show'}
          </button>
          {post.userId == user.id && (
            <>
          <EditItem
            value={post.body}
            setValue={() => {}}
            onSave={async (newTitle, newBody) => {
              const updated = { ...post, title: newTitle, body: newBody };
              await manager.handleUpdatePost(updated);
            }}
            placeholder="Post content"
            multiline={true}
            itemId={post.id}
            titleValue={post.title}
            setTitleValue={() => {}}
          />
              <DeleteItem 
                onDelete={async () => await manager.handleDeletePost(post.id)}
                itemId={post.id}
              />
            </>
          )}
        </div>
      </div>
      {isSelected && (
        <div className="post-content">
          <p>{post.body}</p>
          <button onClick={() => onShowComments(post.id)}>
            {showComments ? 'Hide Comments' : 'Show Comments'}
          </button>
          {showComments && (
            <CommentsSection
              comments={comments}
              newComment={manager.newComment}
              onNewComment={manager.setNewComment}
              onAddComment={() => manager.handleAddComment(post.id)}
              onSaveComment={manager.handleUpdateComment}
              onDeleteComment={manager.handleDeleteComment}
              user={user}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default PostItem;