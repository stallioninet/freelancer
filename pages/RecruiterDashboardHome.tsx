
import React, { useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { ChatContext } from '../contexts/ChatContext';
import { MOCK_RECRUITERS, MOCK_CLIENTS, MOCK_PROJECTS, MOCK_FREELANCERS } from '../constants';
import { UsersIcon } from '../components/icons/UsersIcon';
import { BriefcaseIcon } from '../components/icons/BriefcaseIcon';
import { CheckCircleIcon } from '../components/icons/CheckCircleIcon';
import { ClockIcon } from '../components/icons/ClockIcon';
import { MessageCircleIcon } from '../components/icons/MessageCircleIcon';

const StatCard: React.FC<{ icon: React.ElementType, title: string, value: string | number, color: string }> = ({ icon: Icon, title, value, color }) => (
    <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex justify-between items-center">
            <div>
                <h3 className="text-text-secondary">{title}</h3>
                <p className={`text-3xl font-bold ${color}`}>{value}</p>
            </div>
            <div className={`p-3 rounded-full bg-opacity-20 ${color.replace('text-', 'bg-')}`}>
                <Icon className={`w-6 h-6 ${color}`} />
            </div>
        </div>
    </div>
);

const RecruiterDashboardHome: React.FC = () => {
    const { currentUser } = useContext(AuthContext) || {};
    const chatContext = useContext(ChatContext);

    const recruiterDetails = useMemo(() => {
        return MOCK_RECRUITERS.find(r => r.id === currentUser?.id);
    }, [currentUser]);

    const assignedClients = useMemo(() => {
        if (!recruiterDetails) return [];
        return MOCK_CLIENTS.filter(c => recruiterDetails.assignedClientIds.includes(c.id));
    }, [recruiterDetails]);

    const assignedProjects = useMemo(() => {
        if (assignedClients.length === 0) return [];
        const clientIds = assignedClients.map(c => c.id);
        return MOCK_PROJECTS.filter(p => clientIds.includes(p.clientId) && p.isRecruiter && p.status !== 'Completed');
    }, [assignedClients]);

    const topCandidates = useMemo(() => {
        return [...MOCK_FREELANCERS].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, 5);
    }, []);

    if (!currentUser || !recruiterDetails) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <h2 className="text-3xl font-bold mb-6 text-text-primary">Welcome, {currentUser.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard icon={UsersIcon} title="Assigned Clients" value={assignedClients.length} color="text-secondary" />
                <StatCard icon={BriefcaseIcon} title="Open Projects" value={assignedProjects.length} color="text-yellow-400" />
                <StatCard icon={CheckCircleIcon} title="Successful Hires" value={recruiterDetails.successfulHires} color="text-green-400" />
                <StatCard icon={ClockIcon} title="Avg. Time to Hire" value={`${recruiterDetails.avgTimeToHireDays} days`} color="text-purple-400" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-card p-6 rounded-lg border border-border">
                        <h3 className="text-xl font-bold mb-4 text-text-primary">Assigned Open Projects</h3>
                        <div className="space-y-4">
                            {assignedProjects.slice(0, 5).map(project => (
                                <div key={project.id} className="p-4 bg-background rounded-lg border border-border">
                                    <div className="flex justify-between items-start">
                                        <Link to={`/project/${project.id}`} className="font-bold text-secondary hover:underline">{project.title}</Link>
                                        <span className="font-mono text-green-400">${project.budget}</span>
                                    </div>
                                    <p className="text-sm text-text-secondary">Client: {MOCK_CLIENTS.find(c => c.id === project.clientId)?.name}</p>
                                </div>
                            ))}
                            {assignedProjects.length === 0 && <p className="text-text-secondary">No open projects assigned.</p>}
                        </div>
                    </div>

                    <div className="bg-card p-6 rounded-lg border border-border">
                        <h3 className="text-xl font-bold mb-4 text-text-primary">Top Candidates</h3>
                        <div className="space-y-3">
                            {topCandidates.map(freelancer => (
                                <div key={freelancer.id} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                                    <div className="flex items-center gap-3">
                                        <img src={freelancer.avatarUrl} alt={freelancer.name} className="w-10 h-10 rounded-full" />
                                        <div>
                                            <Link to={`/profile/${freelancer.id}`} className="font-semibold text-secondary hover:underline">{freelancer.name}</Link>
                                            <p className="text-xs text-text-secondary">{freelancer.title}</p>
                                        </div>
                                    </div>
                                    <button className="bg-secondary/20 hover:bg-secondary/40 text-secondary font-semibold py-1.5 px-3 rounded-md text-sm">
                                        Source
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="bg-card p-6 rounded-lg border border-border">
                    <h3 className="text-xl font-bold mb-4 text-text-primary">Assigned Clients</h3>
                    <div className="space-y-4">
                        {assignedClients.map(client => (
                            <div key={client.id} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                                <div className="flex items-center gap-3">
                                    <img src={client.avatarUrl} alt={client.name} className="w-10 h-10 rounded-full" />
                                    <div>
                                        <Link to={`/profile/${client.id}`} className="font-semibold text-secondary hover:underline">{client.name}</Link>
                                        <p className="text-xs text-text-secondary">{client.companyName}</p>
                                    </div>
                                </div>
                                <button onClick={() => chatContext?.openChat(client.id)} className="p-2 rounded-full hover:bg-border">
                                    <MessageCircleIcon className="w-5 h-5 text-text-secondary" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default RecruiterDashboardHome;