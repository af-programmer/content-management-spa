import { useState } from 'react';

const EditItem = ({ value, onSave, onCancel, placeholder = "Edit...", multiline = false, autoFocus = true, itemId, titleValue }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [localValue, setLocalValue] = useState('');
  const [localTitle, setLocalTitle] = useState('');

  const handleSave = async () => {
    if (titleValue !== undefined) {
      if (!localTitle.trim() || !localValue.trim()) return;
      await onSave(localTitle, localValue);
    } else {
      if (!localValue.trim()) return;
      await onSave(localValue);
    }
    setIsEditing(false);
  };

  if (!isEditing) {
    return <button id={`edit-${itemId}`} onClick={() => {
      setLocalValue(value || '');
      setLocalTitle(titleValue || '');
      setIsEditing(true);
    }} className="edit-btn">Edit</button>;
  }

  return (
    <div className="edit-form">
      {titleValue !== undefined && (
        <input
          value={localTitle}
          onChange={(e) => setLocalTitle(e.target.value)}
          placeholder="Title"
          autoFocus={autoFocus}
        />
      )}
      {multiline ? (
        <textarea
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          placeholder={placeholder}
          autoFocus={autoFocus}
        />
      ) : (
        <input
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          placeholder={placeholder}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          autoFocus={autoFocus}
        />
      )}
      <button onClick={handleSave}>Save</button>
      <button onClick={() => {
        onCancel?.();
        setIsEditing(false);
      }}>Cancel</button>
    </div>
  );
};

export default EditItem;
