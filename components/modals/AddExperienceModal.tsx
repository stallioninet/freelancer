
import React, { useState } from 'react';
import type { Experience } from '../../types';
import { XIcon } from '../icons';

interface AddExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: Experience) => void;
}

const AddExperienceModal: React.FC<AddExperienceModalProps> = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState<Experience>({
    title: '',
    company: '',
    period: '',
    description: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.company || !formData.period) return;
    onSave(formData);
    onClose();
    // Reset fields
    setFormData({ title: '', company: '', period: '', description: '' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" 
      aria-modal="true"
      role="dialog"
    >
      <div className="bg-card rounded-lg border border-border shadow-2xl w-full max-w-lg m-4 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-text-primary">
          <XIcon className="w-6 h-6" />
        </button>
        <div className="p-6 border-b border-border">
          <h3 className="text-xl font-semibold text-text-primary">Add Experience</h3>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            <div>
              <label htmlFor="exp-title" className="block text-sm font-medium text-text-secondary">Title</label>
              <input id="exp-title" name="title" type="text" value={formData.title} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
            </div>
            <div>
              <label htmlFor="exp-company" className="block text-sm font-medium text-text-secondary">Company</label>
              <input id="exp-company" name="company" type="text" value={formData.company} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
            </div>
            <div>
              <label htmlFor="exp-period" className="block text-sm font-medium text-text-secondary">Period (e.g., Jan 2020 - Present)</label>
              <input id="exp-period" name="period" type="text" value={formData.period} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
            </div>
            <div>
              <label htmlFor="exp-description" className="block text-sm font-medium text-text-secondary">Description</label>
              <textarea id="exp-description" name="description" rows={4} value={formData.description} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" />
            </div>
          </div>
          <div className="flex justify-end gap-4 p-4 bg-background/50 rounded-b-lg">
            <button type="button" onClick={onClose} className="px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors font-semibold">Cancel</button>
            <button type="submit" className="bg-secondary px-6 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold">Save Experience</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddExperienceModal;
