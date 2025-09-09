

import React, { useState, useMemo } from 'react';
import { MOCK_USERS, MOCK_FREELANCERS, MOCK_CLIENTS } from '../../constants';
// FIX: Import Freelancer type for safe type casting.
import { User, UserRole, VerificationStatus, Freelancer } from '../../types';

const UserManagement: React.FC = () => {
    // Use state to make the UI reactive to changes
    const [freelancers, setFreelancers] = useState(MOCK_FREELANCERS);

    const combinedUsers = useMemo(() => {
        return MOCK_USERS.map(user => {
            if (user.role === 'freelancer') {
                const details = freelancers.find(f => f.id === user.id);
                return { ...user, details };
            }
            if (user.role === 'client') {
                const details = MOCK_CLIENTS.find(c => c.id === user.id);
                return { ...user, details };
            }
            return { ...user, details: null };
        });
    }, [freelancers]);
    
    const getRoleStyles = (role: UserRole) => {
        switch (role) {
            case 'freelancer':
                return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
            case 'client':
                return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
            case 'admin':
                return 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
        }
    };
    
    const getVerificationStatusStyles = (status: VerificationStatus) => {
         switch (status) {
            case 'verified':
                return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
            case 'rejected':
                return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
        }
    }

    const handleToggleWithdrawalHold = (userId: number) => {
        setFreelancers(prevFreelancers => 
            prevFreelancers.map(f => 
                f.id === userId ? { ...f, withdrawalsOnHold: !f.withdrawalsOnHold } : f
            )
        );
    };

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-text-primary">User Management</h2>

            <div className="bg-card p-6 rounded-lg border border-border">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-border text-sm text-text-secondary">
                                <th className="p-3">User</th>
                                <th className="p-3">Role</th>
                                <th className="p-3">ID Verification</th>
                                <th className="p-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {combinedUsers.map(user => (
                                <tr key={user.id} className="border-b border-border last:border-0 hover:bg-background/50">
                                    <td className="p-3">
                                        <div className="flex items-center gap-3">
                                            <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full" />
                                            <div>
                                                <p className="font-medium text-text-primary">{user.name}</p>
                                                <p className="text-sm text-text-secondary">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${getRoleStyles(user.role)}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                     <td className="p-3">
                                        {user.details?.verifications?.identity && (
                                            <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${getVerificationStatusStyles(user.details.verifications.identity)}`}>
                                                {user.details.verifications.identity}
                                            </span>
                                        )}
                                    </td>
                                    <td className="p-3 text-center">
                                        <div className="flex justify-center items-center gap-2">
                                            {user.role === 'freelancer' && user.details && (
                                                <button 
                                                    onClick={() => handleToggleWithdrawalHold(user.id)}
                                                    className={`text-xs font-semibold py-1 px-3 rounded-md transition-colors ${
                                                        // FIX: Cast user.details to Freelancer to safely access withdrawalsOnHold.
                                                        (user.details as Freelancer).withdrawalsOnHold 
                                                        ? 'bg-green-600 hover:bg-green-700 text-white' 
                                                        : 'bg-yellow-600 hover:bg-yellow-700 text-white'
                                                    }`}
                                                >
                                                    {(user.details as Freelancer).withdrawalsOnHold ? 'Release Withdrawals' : 'Hold Withdrawals'}
                                                </button>
                                            )}
                                            <button className="text-xs bg-red-600 hover:bg-red-700 text-white font-semibold py-1 px-3 rounded-md">Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;
