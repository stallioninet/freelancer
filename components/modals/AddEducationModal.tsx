
import React, { useState } from 'react';
import type { Education } from '../../types';
import { XIcon } from '../icons';

interface AddEducationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: Education) => void;
}

const AddEducationModal: React.FC<AddEducationModalProps> = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState<Education>({
    degree: '',
    institution: '',
    period: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.degree || !formData.institution || !formData.period) return;
    onSave(formData);
    onClose();
    // Reset fields
    setFormData({ degree: '', institution: '', period: '' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" 
      aria-modal="true"
      role="dialog"
    >
      <div className="bg-card rounded-lg border border-border shadow-2xl w-full max-w-md m-4 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-text-primary">
          <XIcon className="w-6 h-6" />
        </button>
        <div className="p-6 border-b border-border">
          <h3 className="text-xl font-semibold text-text-primary">Add Education</h3>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="edu-degree" className="block text-sm font-medium text-text-secondary">Degree</label>
              <input id="edu-degree" name="degree" type="text" value={formData.degree} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
            </div>
            <div>
              <label htmlFor="edu-institution" className="block text-sm font-medium text-text-secondary">Institution</label>
              <input id="edu-institution" name="institution" type="text" value={formData.institution} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
            </div>
            <div>
              <label htmlFor="edu-period" className="block text-sm font-medium text-text-secondary">Period (e.g., 2013 - 2017)</label>
              <input id="edu-period" name="period" type="text" value={formData.period} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
            </div>
          </div>
          <div className="flex justify-end gap-4 p-4 bg-background/50 rounded-b-lg">
            <button type="button" onClick={onClose} className="px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors font-semibold">Cancel</button>
            <button type="submit" className="bg-secondary px-6 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold">Save Education</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEducationModal;
