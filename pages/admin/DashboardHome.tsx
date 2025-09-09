import React from 'react';
import { MOCK_PROJECTS, MOCK_FREELANCERS, MOCK_CLIENTS } from '../../constants';
import { UsersIcon } from '../../components/icons/UsersIcon';
import { FileTextIcon } from '../../components/icons/FileTextIcon';
import { DollarSignIcon } from '../../components/icons/DollarSignIcon';
import { BriefcaseIcon } from '../../components/icons/BriefcaseIcon';

const StatCard: React.FC<{ icon: React.ElementType, title: string, value: string | number, color: string }> = ({ icon: Icon, title, value, color }) => (
    <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex justify-between items-center">
            <div>
                <h3 className="text-text-secondary">{title}</h3>
                <p className="text-3xl font-bold text-text-primary">{value}</p>
            </div>
            <div className={`p-3 rounded-full bg-opacity-20 ${color.replace('text-', 'bg-')}`}>
                <Icon className={`w-6 h-6 ${color}`} />
            </div>
        </div>
    </div>
);

const DashboardHome: React.FC = () => {
  const totalUsers = MOCK_FREELANCERS.length + MOCK_CLIENTS.length;
  const totalProjects = MOCK_PROJECTS.length;
  const totalFreelancers = MOCK_FREELANCERS.length;
  const totalClients = MOCK_CLIENTS.length;

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-text-primary">Admin Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={UsersIcon} title="Total Users" value={totalUsers} color="text-secondary" />
        <StatCard icon={FileTextIcon} title="Total Projects" value={totalProjects} color="text-green-400" />
        <StatCard icon={BriefcaseIcon} title="Freelancers" value={totalFreelancers} color="text-yellow-400" />
        <StatCard icon={DollarSignIcon} title="Clients" value={totalClients} color="text-purple-400" />
      </div>

      <div className="mt-8">
        <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-xl font-bold text-text-primary mb-4">Platform Overview</h3>
            <p className="text-text-secondary">
                Welcome to the DevLance admin panel. From here you can manage users, oversee projects, and configure platform settings. 
                Use the sidebar to navigate to the different management sections.
            </p>
            {/* More charts and data can be added here */}
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
