
import React, { useState } from 'react';
import { XIcon } from '../icons';

interface RequestReferenceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSend: (data: { name: string; email: string; message: string }) => void;
}

const RequestReferenceModal: React.FC<RequestReferenceModalProps> = ({ isOpen, onClose, onSend }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState("Hi,\n\nI'm building my reputation on DevLance and would be grateful if you could provide a reference for our work together. Your feedback is highly valued.\n\nThank you!");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    onSend({ name, email, message });
    onClose();
    // Reset fields for next time
    setName('');
    setEmail('');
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
          <h3 className="text-xl font-semibold text-text-primary">Request a Reference</h3>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="ref-name" className="block text-sm font-medium text-text-secondary">Recipient's Name</label>
              <input
                id="ref-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"
                required
              />
            </div>
            <div>
              <label htmlFor="ref-email" className="block text-sm font-medium text-text-secondary">Recipient's Email</label>
              <input
                id="ref-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"
                required
              />
            </div>
             <div>
              <label htmlFor="ref-message" className="block text-sm font-medium text-text-secondary">Personal Message (Optional)</label>
              <textarea
                id="ref-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"
              />
            </div>
          </div>
          <div className="flex justify-end gap-4 p-4 bg-background/50 rounded-b-lg">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-secondary px-6 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold"
            >
              Send Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RequestReferenceModal;
