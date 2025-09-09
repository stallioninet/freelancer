
import React, { useState, useMemo, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { MOCK_CANDIDATE_PIPELINE, MOCK_FREELANCERS, MOCK_PROJECTS, MOCK_CLIENTS } from '../constants';
import type { CandidatePipelineEntry, CandidatePipelineStatus } from '../types';

const RecruiterCandidates: React.FC = () => {
    const { currentUser } = useContext(AuthContext) || {};
    const [pipeline, setPipeline] = useState<CandidatePipelineEntry[]>(MOCK_CANDIDATE_PIPELINE);

    const recruiterProjects = useMemo(() => {
        const clientIds = MOCK_CLIENTS.filter(c => c.assignedRecruiterId === currentUser?.id).map(c => c.id);
        return MOCK_PROJECTS.filter(p => p.isRecruiter && clientIds.includes(p.clientId));
    }, [currentUser]);

    const filteredPipeline = useMemo(() => {
        const projectIds = recruiterProjects.map(p => p.id);
        return pipeline.filter(entry => projectIds.includes(entry.projectId));
    }, [pipeline, recruiterProjects]);

    const handleStatusChange = (entryId: number, newStatus: CandidatePipelineStatus) => {
        setPipeline(prev => 
            prev.map(entry => 
                entry.id === entryId ? { ...entry, status: newStatus } : entry
            )
        );
    };

    const getStatusIndicator = (status: CandidatePipelineStatus) => {
        const styles: { [key in CandidatePipelineStatus]: string } = {
            'Sourced': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
            'Submitted to Client': 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
            'Client Reviewing': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
            'Interviewing': 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
            'Offer Sent': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300',
            'Hired': 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
            'Rejected': 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
        };
        return (
            <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${styles[status]}`}>
                {status}
            </span>
        );
    };
    
    const statusOptions: CandidatePipelineStatus[] = ['Sourced', 'Submitted to Client', 'Client Reviewing', 'Interviewing', 'Offer Sent', 'Hired', 'Rejected'];

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-text-primary">Candidate Pipeline</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-border text-sm text-text-secondary">
                                <th className="p-3">Candidate</th>
                                <th className="p-3">Project</th>
                                <th className="p-3">Submitted At</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPipeline.map(entry => {
                                const freelancer = MOCK_FREELANCERS.find(f => f.id === entry.freelancerId);
                                const project = MOCK_PROJECTS.find(p => p.id === entry.projectId);
                                if (!freelancer || !project) return null;

                                return (
                                    <tr key={entry.id} className="border-b border-border last:border-0 hover:bg-background/50">
                                        <td className="p-3">
                                            <div className="flex items-center gap-3">
                                                <img src={freelancer.avatarUrl} alt={freelancer.name} className="w-10 h-10 rounded-full" />
                                                <div>
                                                    <Link to={`/profile/${freelancer.id}`} className="font-medium text-secondary hover:underline">{freelancer.name}</Link>
                                                    <p className="text-sm text-text-secondary">{freelancer.title}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-3">
                                            <Link to={`/project/${project.id}`} className="text-sm text-text-primary hover:underline">{project.title}</Link>
                                        </td>
                                        <td className="p-3 text-sm text-text-secondary">{entry.submittedAt}</td>
                                        <td className="p-3">{getStatusIndicator(entry.status)}</td>
                                        <td className="p-3">
                                            <select 
                                                value={entry.status} 
                                                onChange={(e) => handleStatusChange(entry.id, e.target.value as CandidatePipelineStatus)}
                                                className="bg-background border border-border rounded-md py-1 px-2 text-sm text-text-primary focus:ring-secondary focus:border-secondary"
                                            >
                                                {statusOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                            </select>
                                        </td>
                                    </tr>
                                )
                            })}
                             {filteredPipeline.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="text-center p-8 text-text-secondary">
                                        You have not sourced any candidates yet.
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

export default RecruiterCandidates;