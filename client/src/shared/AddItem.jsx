const AddItem = ({ value, setValue, onAdd, placeholder = 'Add new item...',
  buttonText = 'Add', secondValue, setSecondValue, secondPlaceholder}) => {
  const handleAdd = async () => {
    if (!value.trim() || (secondValue !== undefined && !secondValue.trim())) return;
    await onAdd(value, secondValue);
    setValue('');
    if (setSecondValue) setSecondValue('');
  };

  return (
    <div className="add-item-section">
      <input 
        value={value} 
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
      />
      {secondValue !== undefined && setSecondValue && (
        <textarea 
          value={secondValue} 
          onChange={(e) => setSecondValue(e.target.value)}
          placeholder={secondPlaceholder || 'Add more...'}
          onKeyDown={(e) => e.ctrlKey && e.key === 'Enter' && handleAdd()}
        />
      )}
      <button onClick={handleAdd}>{buttonText}</button>
    </div>
  );
};

export default AddItem;
