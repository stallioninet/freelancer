
import React, { useState } from 'react';
import { MOCK_VERIFICATION_REQUESTS, MOCK_FREELANCERS, MOCK_CLIENTS } from '../../constants';
import type { VerificationRequest } from '../../constants';

const VerificationManagement: React.FC = () => {
    const [requests, setRequests] = useState<VerificationRequest[]>(
        MOCK_VERIFICATION_REQUESTS.filter(r => r.status === 'pending')
    );

    const handleDecision = (requestId: number, decision: 'approved' | 'rejected') => {
        const request = requests.find(r => r.id === requestId);
        if (!request) return;

        // Update user's verification status in the main mock data
        const freelancer = MOCK_FREELANCERS.find(f => f.id === request.userId);
        if (freelancer) {
            freelancer.verifications.identity = decision === 'approved' ? 'verified' : 'rejected';
        } else {
            const client = MOCK_CLIENTS.find(c => c.id === request.userId);
            if (client) {
                client.verifications.identity = decision === 'approved' ? 'verified' : 'rejected';
            }
        }

        // Remove the request from the pending list
        setRequests(prev => prev.filter(r => r.id !== requestId));
    };
    
    const getStatusIndicator = (status: VerificationRequest['status']) => {
        const styles: { [key in VerificationRequest['status']]: string } = {
            'pending': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
            'approved': 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
            'rejected': 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
        };
        return (
            <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${styles[status]}`}>
                {status}
            </span>
        );
    };

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-text-primary">Verification Management</h2>
            <p className="text-text-secondary mb-6">Review and process pending user identity verification submissions.</p>

            <div className="bg-card p-6 rounded-lg border border-border">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-border text-sm text-text-secondary">
                                <th className="p-3">User</th>
                                <th className="p-3">Request Type</th>
                                <th className="p-3">Date Submitted</th>
                                <th className="p-3">Status</th>
                                <th className="p-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.length > 0 ? requests.map(req => (
                                <tr key={req.id} className="border-b border-border last:border-0 hover:bg-background/50">
                                    <td className="p-3">
                                        <div className="flex items-center gap-3">
                                            <img src={req.userAvatar} alt={req.userName} className="w-10 h-10 rounded-full" />
                                            <div>
                                                <p className="font-medium text-text-primary">{req.userName}</p>
                                                <p className="text-sm text-text-secondary">User ID: {req.userId}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-3 text-text-secondary">{req.requestType}</td>
                                    <td className="p-3 text-text-secondary">{req.dateSubmitted}</td>
                                    <td className="p-3">{getStatusIndicator(req.status)}</td>
                                    <td className="p-3 text-center">
                                        <div className="flex justify-center gap-2">
                                            <button 
                                                onClick={() => handleDecision(req.id, 'approved')}
                                                className="text-xs bg-green-600 hover:bg-green-700 text-white font-semibold py-1 px-3 rounded-md">
                                                Approve
                                            </button>
                                            <button 
                                                onClick={() => handleDecision(req.id, 'rejected')}
                                                className="text-xs bg-red-600 hover:bg-red-700 text-white font-semibold py-1 px-3 rounded-md">
                                                Reject
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="text-center p-8 text-text-secondary">
                                        No pending verification requests.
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

export default VerificationManagement;
