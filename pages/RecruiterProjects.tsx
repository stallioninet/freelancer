
import React, { useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { MOCK_PROJECTS, MOCK_CLIENTS, MOCK_CANDIDATE_PIPELINE } from '../constants';
import type { Project } from '../types';

const RecruiterProjects: React.FC = () => {
    const { currentUser } = useContext(AuthContext) || {};

    const assignedClientIds = useMemo(() => {
        const recruiter = MOCK_CLIENTS.find(c => c.assignedRecruiterId === currentUser?.id);
        if (!recruiter) return [];
        // A recruiter is assigned to clients, so we find clients with this recruiter's ID.
        // The original logic was reversed.
        return MOCK_CLIENTS.filter(c => c.assignedRecruiterId === currentUser?.id).map(c => c.id);
    }, [currentUser]);


    const assignedProjects = useMemo(() => {
        if (!currentUser) return [];
        return MOCK_PROJECTS.filter(p => p.isRecruiter && assignedClientIds.includes(p.clientId));
    }, [currentUser, assignedClientIds]);

    const getStatusIndicator = (status: Project['recruiterStatus']) => {
        if (!status) return null;
        const styles: { [key: string]: string } = {
            'Sourcing': 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
            'Client Review': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
            'Interviewing': 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
            'Offer': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300',
            'Hired': 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        };
        return (
            <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${styles[status]}`}>
                {status}
            </span>
        );
    };

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-text-primary">Manage Projects</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-border text-sm text-text-secondary">
                                <th className="p-3">Project Title</th>
                                <th className="p-3">Client</th>
                                <th className="p-3">Budget</th>
                                <th className="p-3">Candidates</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {assignedProjects.map(project => {
                                const client = MOCK_CLIENTS.find(c => c.id === project.clientId);
                                const candidateCount = MOCK_CANDIDATE_PIPELINE.filter(p => p.projectId === project.id).length;
                                return (
                                    <tr key={project.id} className="border-b border-border last:border-0 hover:bg-background/50">
                                        <td className="p-3 font-medium text-text-primary">{project.title}</td>
                                        <td className="p-3 text-sm text-text-secondary">{client?.name || 'N/A'}</td>
                                        <td className="p-3 font-mono text-green-400">${project.budget.toLocaleString()}</td>
                                        <td className="p-3 text-sm text-text-secondary">{candidateCount}</td>
                                        <td className="p-3">{getStatusIndicator(project.recruiterStatus)}</td>
                                        <td className="p-3">
                                            <Link to={`/project/${project.id}`} className="bg-secondary/20 hover:bg-secondary/40 text-secondary font-semibold py-1.5 px-3 rounded-md text-sm transition-colors">
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                )
                            })}
                             {assignedProjects.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="text-center p-8 text-text-secondary">
                                        You have no projects assigned.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default RecruiterProjects;