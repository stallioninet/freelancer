import React from 'react';

const AdminSettings: React.FC = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-text-primary">Admin Settings</h2>

      <div className="bg-card p-8 rounded-lg border border-border max-w-2xl">
        <h3 className="text-xl font-bold text-text-primary mb-4">Platform Configuration</h3>
        <p className="text-text-secondary mb-6">
          This section will contain settings for managing the entire platform. Options might include setting service fees, managing project categories, configuring email templates, and toggling feature flags.
        </p>

        <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                <label htmlFor="maintenance-mode" className="font-medium text-text-primary">Enable Maintenance Mode</label>
                {/* Basic toggle switch example */}
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                    <input type="checkbox" name="maintenance-mode" id="maintenance-mode" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                    <label htmlFor="maintenance-mode" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 dark:bg-gray-600 cursor-pointer"></label>
                </div>
            </div>
             <div className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                <div>
                    <label htmlFor="service-fee" className="font-medium text-text-primary">Service Fee (%)</label>
                    <p className="text-xs text-text-secondary">The percentage taken from each completed project.</p>
                </div>
                <input type="number" id="service-fee" defaultValue="10" className="w-24 bg-gray-800 border border-gray-600 rounded-lg py-1 px-2 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"/>
            </div>
        </div>

      </div>
    </div>
  );
};

export default AdminSettings;
