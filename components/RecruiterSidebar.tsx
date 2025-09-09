


import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { RecruiterIcon } from './icons/RecruiterIcon';
import { LayoutDashboardIcon } from './icons/LayoutDashboardIcon';
import { BriefcaseIcon } from './icons/BriefcaseIcon';
import { UsersIcon } from './icons/UsersIcon';
import { UserSearchIcon } from './icons/UserSearchIcon';
import { LogOutIcon } from './icons/LogOutIcon';
import { MessageCircleIcon } from './icons/MessageCircleIcon';

const RecruiterSidebar: React.FC = () => {
    const auth = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        auth?.logout();
        navigate('/recruiter/login');
    };

    const NavItem: React.FC<{ to: string; icon: React.ElementType; children: React.ReactNode }> = ({ to, icon: Icon, children }) => (
        <NavLink
            to={to}
            end={to === "/recruiter/dashboard"}
            className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                isActive
                    ? 'bg-secondary text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`
            }
        >
            <Icon className="w-5 h-5" />
            <span className="font-medium">{children}</span>
        </NavLink>
    );

    return (
        <aside className="w-64 flex-shrink-0 bg-gray-900 text-white flex flex-col p-4 border-r border-gray-700">
            <div className="flex items-center gap-3 p-4 mb-6 border-b border-gray-700">
                <RecruiterIcon className="w-8 h-8 text-secondary" />
                <h1 className="text-xl font-bold">Recruiter</h1>
            </div>

            <nav className="flex-1 flex flex-col gap-2">
                <NavItem to="/recruiter/dashboard" icon={LayoutDashboardIcon}>Dashboard</NavItem>
                <NavItem to="/recruiter/projects" icon={BriefcaseIcon}>Projects</NavItem>
                <NavItem to="/recruiter/clients" icon={UsersIcon}>Clients</NavItem>
                <NavItem to="/recruiter/candidates" icon={UserSearchIcon}>Candidates</NavItem>
                <NavItem to="/recruiter/messages" icon={MessageCircleIcon}>Messages</NavItem>
            </nav>

            <div className="mt-auto">
                <div className="p-3 border-t border-gray-700">
                    <p className="font-semibold truncate">{auth?.currentUser?.name}</p>
                    <p className="text-sm text-gray-400 truncate">{auth?.currentUser?.email}</p>
                </div>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors text-red-400 hover:bg-red-900/50"
                >
                    <LogOutIcon className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default RecruiterSidebar;