import React from 'react';

const ToggleSwitch: React.FC<{ checked: boolean; onChange: () => void; label: string }> = ({ checked, onChange, label }) => (
    <label className="flex items-center justify-between cursor-pointer w-full">
      <span className="text-text-secondary text-sm font-medium">{label}</span>
      <div className="relative">
        <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
        <div className={`block w-12 h-7 rounded-full transition ${checked ? 'bg-secondary' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
        <div className={`dot absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition transform ${checked ? 'translate-x-5' : ''}`}></div>
      </div>
    </label>
);

export default ToggleSwitch;
