import { useState } from 'react';

export const useFormData = (initialData) => {
  const [formData, setFormData] = useState(initialData);
  
  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  return [formData, updateField];
};
