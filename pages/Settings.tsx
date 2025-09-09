import React, { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext.js';
import Alert from '../components/Alert.js';

const Settings: React.FC = () => {
  const { currentUser } = useContext(AuthContext) || {};
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [notifications, setNotifications] = useState({ messages: true, projects: false });
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswords(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleNotificationToggle = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);

    if (passwords.new && passwords.new !== passwords.confirm) {
      setMessage({ text: 'New passwords do not match.', type: 'error' });
      return;
    }
    if (passwords.new && passwords.new.length < 8) {
      setMessage({ text: 'New password must be at least 8 characters long.', type: 'error' });
      return;
    }
    
    // Simulate API call
    console.log('Saving settings:', { passwords, notifications });

    setMessage({ text: 'Settings saved successfully!', type: 'success' });
    setPasswords({ current: '', new: '', confirm: '' });
    
    setTimeout(() => setMessage(null), 3000);
  };

  const ToggleSwitch: React.FC<{ checked: boolean; onChange: () => void; label: string }> = ({ checked, onChange, label }) => (
    <label className="flex items-center justify-between cursor-pointer">
      <span className="text-text-secondary">{label}</span>
      <div className="relative">
        <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
        <div className={`block w-14 h-8 rounded-full transition ${checked ? 'bg-secondary' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
        <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition transform ${checked ? 'translate-x-6' : ''}`}></div>
      </div>
    </label>
  );

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-text-primary">Settings</h2>
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit} className="bg-card p-8 rounded-lg border border-border space-y-8">
          
          {/* Account Information */}
          <fieldset>
            <legend className="text-xl font-bold text-text-primary mb-4 border-b border-border pb-2">Account Information</legend>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary">Full Name</label>
                <input type="text" value={currentUser?.name || ''} disabled className="mt-1 w-full bg-background/50 border border-border rounded-lg py-2 px-4 text-text-secondary cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary">Email Address</label>
                <input type="email" value={currentUser?.email || ''} disabled className="mt-1 w-full bg-background/50 border border-border rounded-lg py-2 px-4 text-text-secondary cursor-not-allowed" />
              </div>
            </div>
          </fieldset>

          {/* Change Password */}
          <fieldset>
            <legend className="text-xl font-bold text-text-primary mb-4 border-b border-border pb-2">Change Password</legend>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary">Current Password</label>
                <input type="password" name="current" value={passwords.current} onChange={handlePasswordChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary">New Password</label>
                <input type="password" name="new" value={passwords.new} onChange={handlePasswordChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary">Confirm New Password</label>
                <input type="password" name="confirm" value={passwords.confirm} onChange={handlePasswordChange} className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary" />
              </div>
            </div>
          </fieldset>
          
          {/* Notifications */}
          <fieldset>
            <legend className="text-xl font-bold text-text-primary mb-4 border-b border-border pb-2">Notifications</legend>
            <div className="space-y-4">
              <ToggleSwitch 
                label="Email notifications for new messages"
                checked={notifications.messages}
                onChange={() => handleNotificationToggle('messages')}
              />
              <ToggleSwitch
                label="Get notified about relevant projects"
                checked={notifications.projects}
                onChange={() => handleNotificationToggle('projects')}
              />
            </div>
          </fieldset>
          
          {message && <Alert message={message.text} type={message.type} />}

          <div className="flex justify-end pt-4">
             <button type="submit" className="bg-secondary hover:bg-primary text-white font-bold py-2 px-8 rounded-lg transition-colors">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Settings;