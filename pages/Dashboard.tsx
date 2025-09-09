import React, { useContext, useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { MOCK_PROJECTS, MOCK_FREELANCERS } from '../constants.js';
import { AuthContext } from '../contexts/AuthContext.js';
import { useTheme } from '../contexts/ThemeContext.js';
import ClientDashboard from '../components/ClientDashboard.js';
import { Navigate } from 'react-router-dom';

const FreelancerAnalyticsDashboard: React.FC = () => {
  const { theme } = useTheme();
  const [tooltipStyle, setTooltipStyle] = useState({});

  useEffect(() => {
    // These RGB values are derived from the CSS variables in index.html
    const newStyle = {
      backgroundColor: theme === 'dark' ? 'rgb(31 41 55)' : 'rgb(255 255 255)',
      border: `1px solid ${theme === 'dark' ? 'rgb(55 65 81)' : 'rgb(229 231 235)'}`,
      color: theme === 'dark' ? 'rgb(249 250 251)' : 'rgb(17 24 39)',
    };
    setTooltipStyle(newStyle);
  }, [theme]);

  const projectCategoryData = MOCK_PROJECTS.reduce((acc, project) => {
    const existing = acc.find(item => item.name === project.category);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ name: project.category, count: 1 });
    }
    return acc;
  }, [] as { name: string; count: number }[]);

  const freelancerSkillData = MOCK_FREELANCERS.flatMap(f => f.skills).reduce((acc, skill) => {
    const existing = acc.find(item => item.name === skill);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ name: skill, count: 1 });
    }
    return acc;
  }, [] as { name: string; count: number }[]).sort((a,b) => b.count - a.count).slice(0, 5);
  
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-text-primary">Platform Analytics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-text-secondary">Total Projects</h3>
          <p className="text-3xl font-bold text-secondary">{MOCK_PROJECTS.length}</p>
        </div>
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-text-secondary">Active Freelancers</h3>
          <p className="text-3xl font-bold text-secondary">{MOCK_FREELANCERS.length}</p>
        </div>
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-text-secondary">Average Budget</h3>
          <p className="text-3xl font-bold text-green-400">${(MOCK_PROJECTS.reduce((sum, p) => sum + p.budget, 0) / MOCK_PROJECTS.length).toFixed(0)}</p>
        </div>
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-text-secondary">Total Bids</h3>
          <p className="text-3xl font-bold text-yellow-400">{MOCK_PROJECTS.reduce((sum, p) => sum + p.bidCount, 0)}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-xl font-bold mb-4 text-text-primary">Projects by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={projectCategoryData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                {projectCategoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-xl font-bold mb-4 text-text-primary">Top 5 Freelancer Skills</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={freelancerSkillData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#D1D5DB" />
              <YAxis stroke="#D1D5DB" />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
              <Bar dataKey="count" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};


const Dashboard: React.FC = () => {
  const auth = useContext(AuthContext);

  if (auth?.currentUser?.role === 'recruiter') {
    return <Navigate to="/recruiter/dashboard" replace />;
  }

  if (auth?.currentUser?.role === 'client') {
    return <ClientDashboard />;
  }

  // For freelancers or other roles, show the analytics dashboard
  return <FreelancerAnalyticsDashboard />;
};

export default Dashboard;