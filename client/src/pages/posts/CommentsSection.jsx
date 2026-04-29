import AddItem from '../../shared/AddItem';
import EditItem from '../../shared/EditItem';
import DeleteItem from '../../shared/DeleteItem';

const CommentsSection = ({ comments, newComment, onNewComment, onAddComment, onEditComment, onSaveComment, onDeleteComment, user }) => (
  <div className="comments-section">
    <AddItem 
      value={newComment} 
      setValue={onNewComment} 
      onAdd={onAddComment} 
      placeholder="Comment..." 
      buttonText="Add" 
    />
    {comments.map(comment => (
      <div key={comment.id} className="comment-item">
        <div className="comment-header">
          <strong>{comment.email}</strong>
        </div>
        <div>{comment.body}</div>
        {comment.email === user.email && (
          <div>
            <EditItem 
              value={comment.body} 
              setValue={(value) => onEditComment({ ...comment, body: value })} 
              onSave={(value) => onSaveComment({ ...comment, body: value })} 
              onCancel={() => onEditComment(null)} 
              multiline={true} 
              itemId={comment.id}
            />
            <DeleteItem onDelete={() => onDeleteComment(comment.id)} />
          </div>
        )}
      </div>
    ))}
  </div>
);

export default CommentsSection;