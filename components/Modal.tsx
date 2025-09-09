import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, onConfirm, title, children }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" 
      aria-modal="true"
      role="dialog"
    >
      <div className="bg-card rounded-lg border border-border shadow-2xl w-full max-w-md m-4">
        <div className="p-6 border-b border-border">
          <h3 className="text-xl font-semibold text-text-primary">{title}</h3>
        </div>
        <div className="p-6 text-text-secondary">
          {children}
        </div>
        <div className="flex justify-end gap-4 p-4 bg-background/50 rounded-b-lg">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-lg hover:bg-border transition-colors font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="bg-secondary px-6 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;