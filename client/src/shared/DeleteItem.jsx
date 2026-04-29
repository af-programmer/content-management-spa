const DeleteItem = ({ 
  onDelete, 
  buttonText = 'Delete',
  onError
}) => {
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await onDelete();
      } catch (err) {
        if (onError) onError(`Failed to delete item: ${err.message}`);
      }
    }
  };

  return (
    <button onClick={handleDelete} className="delete-btn">{buttonText}</button>
  );
};

export default DeleteItem;
