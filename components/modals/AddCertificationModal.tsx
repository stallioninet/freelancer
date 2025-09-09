
import React, { useState } from 'react';
import type { Certification } from '../../types';
import { XIcon } from '../icons';

interface AddCertificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: Certification) => void;
}

const AddCertificationModal: React.FC<AddCertificationModalProps> = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    issuer: '',
    year: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.issuer || !formData.year) return;
    onSave({
        ...formData,
        year: parseInt(formData.year, 10)
    });
    onClose();
    // Reset fields
    setFormData({ name: '', issuer: '', year: '' });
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
          <h3 className="text-xl font-semibold text-text-primary">Add Certification</h3>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="cert-name" className="block text-sm font-medium text-text-secondary">Certification Name</label>
              <input id="cert-name" name="name" type="text" value={formData.name} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
            </div>
            <div>
              <label htmlFor="cert-issuer" className="block text-sm font-medium text-text-secondary">Issuer</label>
              <input id="cert-issuer" name="issuer" type="text" value={formData.issuer} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
            </div>
            <div>
              <label htmlFor="cert-year" className="block text-sm font-medium text-text-secondary">Year</label>
              <input id="cert-year" name="year" type="number" placeholder={new Date().getFullYear().toString()} value={formData.year} onChange={handleInputChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" required />
            </div>
          </div>
          <div className="flex justify-end gap-4 p-4 bg-background/50 rounded-b-lg">
            <button type="button" onClick={onClose} className="px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors font-semibold">Cancel</button>
            <button type="submit" className="bg-secondary px-6 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold">Save Certification</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCertificationModal;
