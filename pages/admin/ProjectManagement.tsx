
import React from 'react';
import { MOCK_PROJECTS, MOCK_USERS } from '../../constants';
import type { Project } from '../../types';

const ProjectManagement: React.FC = () => {

    const getUserById = (id: number) => MOCK_USERS.find(u => u.id === id);

    const getStatusIndicator = (status: Project['status']) => {
        const styles: { [key in Project['status']]: string } = {
            'Bidding': 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
            'In Progress': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
            'In Review': 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
            'Completed': 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        };
        return (
            <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${styles[status]}`}>
                {status}
            </span>
        );
    };

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-text-primary">Project Management</h2>

            <div className="bg-card p-6 rounded-lg border border-border">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-border text-sm text-text-secondary">
                                <th className="p-3">Project Title</th>
                                <th className="p-3">Client</th>
                                <th className="p-3">Freelancer</th>
                                <th className="p-3">Budget</th>
                                <th className="p-3">Status</th>
                                <th className="p-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_PROJECTS.slice(0, 200).map(project => { // Limiting for performance
                                const client = getUserById(project.clientId);
                                const freelancer = project.freelancerId ? getUserById(project.freelancerId) : null;
                                return (
                                <tr key={project.id} className="border-b border-border last:border-0 hover:bg-background/50">
                                    <td className="p-3 font-medium text-text-primary">{project.title}</td>
                                    <td className="p-3 text-sm text-text-secondary">{client?.name || 'N/A'}</td>
                                    <td className="p-3 text-sm text-text-secondary">{freelancer?.name || 'Hiring'}</td>
                                    <td className="p-3 font-mono text-green-400">${project.budget.toLocaleString()}</td>
                                    <td className="p-3">{getStatusIndicator(project.status)}</td>
                                    <td className="p-3 text-center">
                                        <div className="flex justify-center gap-2">
                                            <button className="text-xs bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1 px-3 rounded-md">View</button>
                                            <button className="text-xs bg-red-600 hover:bg-red-700 text-white font-semibold py-1 px-3 rounded-md">Remove</button>
                                        </div>
                                    </td>
                                </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProjectManagement;
