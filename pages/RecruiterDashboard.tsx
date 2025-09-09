


import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import RecruiterSidebar from '../components/RecruiterSidebar';
import RecruiterHeader from '../components/recruiter/RecruiterHeader';

const RecruiterDashboard: React.FC = () => {
    const location = useLocation();
    const isMessagesPage = location.pathname.startsWith('/recruiter/messages');

    return (
        <div className="flex h-screen bg-background text-text-primary">
            <RecruiterSidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <RecruiterHeader />
                <main className={`flex-1 overflow-y-auto ${isMessagesPage ? 'p-0' : 'p-8'}`}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default RecruiterDashboard;