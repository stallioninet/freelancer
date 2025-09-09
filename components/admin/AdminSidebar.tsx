
import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import { ShieldIcon } from '../icons/ShieldIcon';
import { LayoutDashboardIcon } from '../icons/LayoutDashboardIcon';
import { UsersIcon } from '../icons/UsersIcon';
import { FileTextIcon } from '../icons/FileTextIcon';
import { Settings2Icon } from '../icons/Settings2Icon';
import { LogOutIcon } from '../icons/LogOutIcon';
import { BadgeCheckIcon } from '../icons/BadgeCheckIcon';

const AdminSidebar: React.FC = () => {
    const auth = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        auth?.logout();
        navigate('/admin/login');
    };

    const NavItem: React.FC<{ to: string; icon: React.ElementType; children: React.ReactNode }> = ({ to, icon: Icon, children }) => (
        <NavLink
            to={to}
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
                <ShieldIcon className="w-8 h-8 text-secondary" />
                <h1 className="text-xl font-bold">Admin Panel</h1>
            </div>

            <nav className="flex-1 flex flex-col gap-2">
                <NavItem to="/admin/dashboard" icon={LayoutDashboardIcon}>Dashboard</NavItem>
                <NavItem to="/admin/users" icon={UsersIcon}>Users</NavItem>
                <NavItem to="/admin/projects" icon={FileTextIcon}>Projects</NavItem>
                <NavItem to="/admin/verifications" icon={BadgeCheckIcon}>Verifications</NavItem>
                <NavItem to="/admin/settings" icon={Settings2Icon}>Settings</NavItem>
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

export default AdminSidebar;