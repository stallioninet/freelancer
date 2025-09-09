import React, { useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { MOCK_PROJECTS, MOCK_FREELANCERS } from '../constants';
import type { Project } from '../types';

import { ClipboardListIcon } from './icons/ClipboardListIcon';
import { DollarSignIcon } from './icons/DollarSignIcon';
import { UsersRoundIcon } from './icons/UsersRoundIcon';
import { EyeIcon } from './icons/EyeIcon';

const StatCard: React.FC<{ icon: React.ElementType, title: string, value: string | number, color: string }> = ({ icon: Icon, title, value, color }) => (
    <div className="bg-card p-6 rounded-lg border border-border flex items-center gap-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-opacity-20 ${color.replace('text-', 'bg-')}`}>
            <Icon className={`w-6 h-6 ${color}`} />
        </div>
        <div>
            <h3 className="text-text-secondary text-sm">{title}</h3>
            <p className="text-2xl font-bold text-text-primary">{value}</p>
        </div>
    </div>
);


const ClientDashboard: React.FC = () => {
    const { currentUser } = useContext(AuthContext) || {};

    const clientProjects = useMemo(() => {
        if (!currentUser) return [];
        return MOCK_PROJECTS.filter(p => p.clientId === currentUser.id);
    }, [currentUser]);

    const stats = useMemo(() => {
        const activeProjects = clientProjects.filter(p => p.status !== 'Completed').length;
        const totalSpent = clientProjects.filter(p => p.status === 'Completed').reduce((sum, p) => sum + p.budget, 0);
        const freelancersHired = new Set(clientProjects.map(p => p.freelancerId).filter(Boolean)).size;
        const projectsInReview = clientProjects.filter(p => p.status === 'In Review').length;
        return { activeProjects, totalSpent, freelancersHired, projectsInReview };
    }, [clientProjects]);

    const getStatusIndicator = (status: Project['status']) => {
        const styles: { [key in Project['status']]: string } = {
            'Bidding': 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-500/30',
            'In Progress': 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-500/20 dark:text-yellow-300 dark:border-yellow-500/30',
            'In Review': 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-500/20 dark:text-purple-300 dark:border-purple-500/30',
            'Completed': 'bg-green-100 text-green-800 border-green-200 dark:bg-green-500/20 dark:text-green-300 dark:border-green-500/30',
        };
        const dotStyles: { [key in Project['status']]: string } = {
            'Bidding': 'bg-blue-400',
            'In Progress': 'bg-yellow-400 animate-pulse',
            'In Review': 'bg-purple-400',
            'Completed': 'bg-green-400',
        };
        return (
            <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status]}`}>
                <span className={`w-2 h-2 rounded-full ${dotStyles[status]}`}></span>
                {status}
            </div>
        );
    };

    if (!currentUser) return null;

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-text-primary">Welcome, {currentUser.name}</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard icon={ClipboardListIcon} title="Active Projects" value={stats.activeProjects} color="text-secondary" />
                <StatCard icon={DollarSignIcon} title="Total Spent" value={`$${stats.totalSpent.toLocaleString()}`} color="text-green-400" />
                <StatCard icon={UsersRoundIcon} title="Freelancers Hired" value={stats.freelancersHired} color="text-yellow-400" />
                <StatCard icon={EyeIcon} title="Projects In Review" value={stats.projectsInReview} color="text-purple-400" />
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-xl font-bold mb-4 text-text-primary">My Projects</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-border text-sm text-text-secondary">
                                <th className="p-3">Project</th>
                                <th className="p-3">Freelancer</th>
                                <th className="p-3">Budget</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clientProjects.map(project => {
                                const freelancer = MOCK_FREELANCERS.find(f => f.id === project.freelancerId);
                                return (
                                    <tr key={project.id} className="border-b border-border last:border-0 hover:bg-background/50">
                                        <td className="p-3 font-medium text-text-primary">{project.title}</td>
                                        <td className="p-3">
                                            {freelancer ? (
                                                <div className="flex items-center gap-2">
                                                    <img src={freelancer.avatarUrl} alt={freelancer.name} className="w-8 h-8 rounded-full" />
                                                    <span className="text-sm">{freelancer.name}</span>
                                                </div>
                                            ) : (
                                                <span className="text-sm text-text-secondary italic">Hiring</span>
                                            )}
                                        </td>
                                        <td className="p-3 font-mono text-text-secondary">${project.budget.toLocaleString()}</td>
                                        <td className="p-3">{getStatusIndicator(project.status)}</td>
                                        <td className="p-3">
                                            <Link to={`/project/${project.id}`} className="bg-secondary/20 hover:bg-secondary/40 text-secondary font-semibold py-1.5 px-3 rounded-md text-sm transition-colors">
                                                Manage
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ClientDashboard;