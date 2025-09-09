import React, { useContext, useMemo, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { MOCK_PROJECTS, MOCK_CLIENTS } from '../constants';
import ProjectCard from '../components/ProjectCard';
import type { Client, Project } from '../types';
import { Navigate } from 'react-router-dom';

type Tab = 'open' | 'wip' | 'past';

const MyProjects: React.FC = () => {
  const { currentUser } = useContext(AuthContext) || {};
  const [activeTab, setActiveTab] = useState<Tab>('open');

  const clientMap = useMemo(() => {
    const map = new Map<number, Client>();
    MOCK_CLIENTS.forEach(client => map.set(client.id, client));
    return map;
  }, []);

  const { openProjects, wipProjects, pastProjects } = useMemo(() => {
    if (!currentUser || currentUser.role !== 'freelancer') {
      return { openProjects: [], wipProjects: [], pastProjects: [] };
    }

    const myId = currentUser.id;

    const open: Project[] = MOCK_PROJECTS.filter(p => 
        p.status === 'Bidding' &&
        !p.freelancerId &&
        p.bids.some(b => b.freelancerId === myId)
    );
    
    const wip: Project[] = MOCK_PROJECTS.filter(p => 
        p.freelancerId === myId &&
        (p.status === 'In Progress' || p.status === 'In Review')
    );

    const past: Project[] = MOCK_PROJECTS.filter(p => 
        p.freelancerId === myId &&
        p.status === 'Completed'
    );

    return { openProjects: open, wipProjects: wip, pastProjects: past };
  }, [currentUser]);

  if (!currentUser) {
    // Should be handled by ProtectedRoute, but as a fallback
    return <Navigate to="/login" />;
  }
  
  if (currentUser.role !== 'freelancer') {
      return (
          <div className="text-center p-8">
              <h2 className="text-2xl font-bold">Access Denied</h2>
              <p className="text-text-secondary">This page is only available for freelancers.</p>
          </div>
      );
  }

  const tabs: { key: Tab; label: string; data: Project[] }[] = [
    { key: 'open', label: 'Open Projects', data: openProjects },
    { key: 'wip', label: 'Work in Progress', data: wipProjects },
    { key: 'past', label: 'Past Projects', data: pastProjects },
  ];

  const currentProjects = tabs.find(tab => tab.key === activeTab)?.data || [];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-text-primary">My Projects</h2>

      <div className="border-b border-border mb-6">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`${
                activeTab === tab.key
                  ? 'border-secondary text-secondary'
                  : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300 dark:hover:border-gray-600'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}
            >
              {tab.label}
              <span className={`px-2.5 py-0.5 rounded-full text-xs ${
                  activeTab === tab.key ? 'bg-secondary text-white' : 'bg-gray-200 dark:bg-gray-700 text-text-primary'
              }`}>{tab.data.length}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="space-y-6">
        {currentProjects.length > 0 ? (
          currentProjects.map(project => {
            const client = clientMap.get(project.clientId);
            if (!client) return null;
            return <ProjectCard key={project.id} project={project} client={client} />;
          })
        ) : (
          <div className="text-center py-16 bg-card border border-border rounded-lg">
             <h3 className="text-xl font-semibold text-text-primary">No Projects Here</h3>
             <p className="text-text-secondary mt-2">There are no projects in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyProjects;