
import React, { useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { ChatContext } from '../contexts/ChatContext';
import { MOCK_CLIENTS, MOCK_PROJECTS } from '../constants';
import { MessageCircleIcon } from '../components/icons/MessageCircleIcon';

const RecruiterClients: React.FC = () => {
    const { currentUser } = useContext(AuthContext) || {};
    const chatContext = useContext(ChatContext);

    const assignedClients = useMemo(() => {
        if (!currentUser) return [];
        return MOCK_CLIENTS.filter(c => c.assignedRecruiterId === currentUser.id);
    }, [currentUser]);

    const getOpenRolesCount = (clientId: number) => {
        return MOCK_PROJECTS.filter(p => p.clientId === clientId && p.isRecruiter && p.status !== 'Completed').length;
    };

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-text-primary">My Clients</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {assignedClients.map(client => (
                        <div key={client.id} className="p-4 bg-background rounded-lg border border-border flex flex-col">
                            <div className="flex items-center gap-4 mb-4">
                                <img src={client.avatarUrl} alt={client.name} className="w-16 h-16 rounded-full" />
                                <div>
                                    <Link to={`/profile/${client.id}`} className="font-bold text-lg text-secondary hover:underline">{client.name}</Link>
                                    <p className="text-sm text-text-secondary">{client.companyName}</p>
                                </div>
                            </div>
                            <div className="flex-grow">
                                <div className="text-sm text-text-secondary">
                                    <span className="font-semibold text-text-primary">{getOpenRolesCount(client.id)}</span> Open Roles
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-border flex justify-end">
                                <button 
                                    onClick={() => chatContext?.openChat(client.id)} 
                                    className="flex items-center gap-2 bg-secondary/20 hover:bg-secondary/40 text-secondary font-semibold py-1.5 px-3 rounded-md text-sm transition-colors"
                                >
                                    <MessageCircleIcon className="w-4 h-4" />
                                    Contact
                                </button>
                            </div>
                        </div>
                    ))}
                    {assignedClients.length === 0 && (
                        <p className="md:col-span-2 lg:col-span-3 text-center p-8 text-text-secondary">
                            You have no clients assigned.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RecruiterClients;