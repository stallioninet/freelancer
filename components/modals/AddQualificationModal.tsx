
import React, { useState } from 'react';
import type { Qualification } from '../../types';
import { XIcon } from '../icons';

interface AddQualificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: Qualification) => void;
}

const AddQualificationModal: React.FC<AddQualificationModalProps> = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onSave({ name });
    onClose();
    setName('');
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
          <h3 className="text-xl font-semibold text-text-primary">Add Qualification</h3>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="qual-name" className="block text-sm font-medium text-text-secondary">Qualification</label>
              <input
                id="qual-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Expert in React & Redux"
                className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"
                required
              />
            </div>
          </div>
          <div className="flex justify-end gap-4 p-4 bg-background/50 rounded-b-lg">
            <button type="button" onClick={onClose} className="px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors font-semibold">Cancel</button>
            <button type="submit" className="bg-secondary px-6 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold">Save Qualification</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddQualificationModal;
