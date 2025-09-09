
import React, { useState, useContext, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext.js';
import { ChatContext } from '../contexts/ChatContext.js';
import { useTheme } from '../contexts/ThemeContext.js';
import Modal from './Modal.js';

import {
    UserCircleIcon,
    LogOutIcon,
    CreditCardIcon,
    BarChartIcon,
    DollarSignIcon,
    SettingsIcon,
    MessageCircleIcon,
    ChevronDownIcon,
    SunIcon,
    MoonIcon,
    HelpCircleIcon
} from './icons/index.js';

const NavItem: React.FC<{ to: string; end?: boolean; children: React.ReactNode }> = ({ to, end = false, children }) => (
  <NavLink
    to={to}
    end={end}
    className={({ isActive }) =>
      `text-sm font-medium transition-colors ${
        isActive ? 'text-secondary' : 'text-text-secondary hover:text-text-primary'
      }`
    }
  >
    {children}
  </NavLink>
);

const DropdownMenuItem: React.FC<{ to: string; onClick: () => void; children: React.ReactNode }> = ({ to, onClick, children }) => (
    <li>
        <Link to={to} onClick={onClick} className="flex items-center gap-3 px-4 py-2 text-text-secondary hover:bg-border transition-colors">
            {children}
        </Link>
    </li>
);

const DropdownMenuButton: React.FC<{ onClick: () => void; children: React.ReactNode; isRed?: boolean }> = ({ onClick, children, isRed = false }) => (
    <li>
        <button onClick={onClick} className={`flex items-center gap-3 w-full text-left px-4 py-2 ${isRed ? 'text-red-400' : 'text-text-secondary'} hover:bg-border transition-colors`}>
            {children}
        </button>
    </li>
);


const Header: React.FC = () => {
  const auth = useContext(AuthContext);
  const chatContext = useContext(ChatContext);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [chatDropdownOpen, setChatDropdownOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const chatDropdownRef = useRef<HTMLDivElement>(null);
  const accountDropdownRef = useRef<HTMLDivElement>(null);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  const handleLogoutConfirm = () => {
    auth?.logout();
    setDropdownOpen(false);
    setIsLogoutModalOpen(false);
    navigate('/login');
  };
  
  const handleLogoutClick = () => {
    setDropdownOpen(false);
    setIsLogoutModalOpen(true);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
      if (chatDropdownRef.current && !chatDropdownRef.current.contains(event.target as Node)) {
        setChatDropdownOpen(false);
      }
      if (accountDropdownRef.current && !accountDropdownRef.current.contains(event.target as Node)) {
        setAccountDropdownOpen(false);
      }
       if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeConversations = chatContext?.conversations.filter(c => c.status === 'active' && !c.archived);
  const unreadCount = chatContext?.conversations.filter(c => c.status === 'pending' && !c.archived && c.otherParticipant.role === 'client' && auth?.currentUser?.role === 'freelancer').length;

  const dashboardPath = auth?.currentUser?.role === 'recruiter' ? '/recruiter-dashboard' : '/';

  return (
    <>
      <header className="flex-shrink-0 bg-card border-b border-border p-4 flex justify-between items-center z-20">
        {/* Left Side */}
        <div className="flex items-center gap-6">
            <Link to={auth?.currentUser ? dashboardPath : "/projects"} className="text-2xl font-bold text-secondary">
                DevLance
            </Link>
            <nav className="hidden md:flex items-center gap-6">
                {auth?.currentUser && <NavItem to={dashboardPath} end={true}>Dashboard</NavItem>}
                {auth?.currentUser?.role === 'freelancer' && <NavItem to="/my-projects">My Projects</NavItem>}
                <NavItem to="/projects">Projects</NavItem>
                <NavItem to="/freelancers">Freelancers</NavItem>
                
                {auth?.currentUser && (
                    <>
                        <div className="relative" ref={profileDropdownRef}>
                            <button
                                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                                className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                                    profileDropdownOpen ? 'text-secondary' : 'text-text-secondary hover:text-text-primary'
                                }`}
                            >
                                <span>Profile</span>
                                <ChevronDownIcon className={`w-4 h-4 transition-transform ${profileDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {profileDropdownOpen && (
                                <div className="absolute left-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-lg z-10">
                                <ul className="py-1 text-sm">
                                    <DropdownMenuItem to="/profile" onClick={() => setProfileDropdownOpen(false)}>
                                        <UserCircleIcon className="w-5 h-5" /> My Profile
                                    </DropdownMenuItem>
                                </ul>
                                </div>
                            )}
                        </div>

                        {auth.currentUser.role !== 'recruiter' && (
                            <div className="relative" ref={accountDropdownRef}>
                                <button
                                    onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                                    className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                                        accountDropdownOpen ? 'text-secondary' : 'text-text-secondary hover:text-text-primary'
                                    }`}
                                >
                                    <span>Account</span>
                                    <ChevronDownIcon className={`w-4 h-4 transition-transform ${accountDropdownOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {accountDropdownOpen && (
                                    <div className="absolute left-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-lg z-10">
                                    <ul className="py-1 text-sm">
                                        {auth.currentUser.role === 'freelancer' && (
                                            <DropdownMenuItem to="/membership" onClick={() => setAccountDropdownOpen(false)}>
                                                <CreditCardIcon className="w-5 h-5" /> Membership
                                            </DropdownMenuItem>
                                        )}
                                        <DropdownMenuItem to="/account-analytics" onClick={() => setAccountDropdownOpen(false)}>
                                            <BarChartIcon className="w-5 h-5" /> Account Analytics
                                        </DropdownMenuItem>
                                        <DropdownMenuItem to="/finances" onClick={() => setAccountDropdownOpen(false)}>
                                            <DollarSignIcon className="w-5 h-5" /> Finances
                                        </DropdownMenuItem>
                                        
                                        <div className="my-1 border-t border-border"></div>

                                        <DropdownMenuItem to="/settings" onClick={() => setAccountDropdownOpen(false)}>
                                            <SettingsIcon className="w-5 h-5" /> Settings
                                        </DropdownMenuItem>
                                        <DropdownMenuItem to="#" onClick={() => setAccountDropdownOpen(false)}>
                                            <HelpCircleIcon className="w-5 h-5" /> Help & Support
                                        </DropdownMenuItem>
                                    </ul>
                                    </div>
                                )}
                            </div>
                        )}
                    </>
                )}
            </nav>
        </div>

        {/* Right side */}
        <div className="flex-1 flex justify-end items-center gap-2 sm:gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-border transition-colors flex-shrink-0"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <MoonIcon className="w-5 h-5 sm:w-6 sm:h-6 text-text-secondary" /> : <SunIcon className="w-5 h-5 sm:w-6 sm:h-6 text-text-secondary" />}
          </button>
          {auth?.currentUser ? (
            <>
              {auth.currentUser.role === 'client' && (
                <Link to="/post-project" className="bg-secondary px-4 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold text-sm">
                    Post a Project
                </Link>
              )}
              
              {/* Chat Icon & Dropdown */}
              <div className="relative" ref={chatDropdownRef}>
                <button 
                  onClick={() => setChatDropdownOpen(!chatDropdownOpen)} 
                  className="p-2 rounded-full hover:bg-border relative"
                  aria-label="Open messages"
                >
                  <MessageCircleIcon className="w-6 h-6 text-text-secondary" />
                  {unreadCount && unreadCount > 0 ? (
                    <span className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-red-500 text-white text-xs text-center leading-4">
                      {unreadCount}
                    </span>
                  ) : null}
                </button>
                {chatDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-lg z-10">
                    <div className="p-3 border-b border-border flex justify-between items-center">
                        <h3 className="font-semibold text-text-primary">Messages</h3>
                    </div>
                    <ul className="py-1 text-sm max-h-80 overflow-y-auto">
                       {activeConversations && activeConversations.length > 0 ? activeConversations.slice(0, 5).map(convo => (
                           <li key={convo.id}>
                               <button 
                                   onClick={() => {
                                       chatContext?.openChat(convo.otherParticipant.id);
                                       setChatDropdownOpen(false);
                                   }} 
                                   className="w-full text-left flex items-center gap-3 px-4 py-2 text-text-secondary hover:bg-border transition-colors"
                               >
                                  <img src={convo.otherParticipant.avatarUrl} alt={convo.otherParticipant.name} className="w-10 h-10 rounded-full" />
                                  <div className="flex-grow overflow-hidden">
                                    <p className="font-semibold text-text-primary truncate">{convo.otherParticipant.name}</p>
                                    <p className="text-sm text-text-secondary truncate">{convo.messages[convo.messages.length - 1]?.text}</p>
                                  </div>
                               </button>
                           </li>
                       )) : (
                           <li className="px-4 py-3 text-center text-text-secondary">No recent conversations.</li>
                       )}
                    </ul>
                    <div className="border-t border-border">
                        <Link to="/messages" onClick={() => setChatDropdownOpen(false)} className="block text-center p-3 text-secondary text-sm font-semibold hover:bg-border transition-colors">
                            View all in Inbox
                        </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Icon & Dropdown */}
              <div className="relative" ref={dropdownRef}>
                  <button onClick={() => setDropdownOpen(!dropdownOpen)}>
                    <img 
                      src={auth.currentUser.avatarUrl} 
                      alt="User Avatar"
                      className="rounded-full w-10 h-10"
                    />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-lg z-10">
                      <div className="p-3 border-b border-border">
                        <p className="font-semibold text-text-primary">{auth.currentUser.name}</p>
                        <p className="text-sm text-text-secondary truncate">{auth.currentUser.email}</p>
                        <span className="mt-2 inline-block bg-secondary/20 text-secondary text-xs font-semibold px-2 py-1 rounded-full capitalize">
                          {auth.currentUser.role}
                        </span>
                      </div>
                      <ul className="py-1 text-sm">
                        <DropdownMenuButton onClick={handleLogoutClick} isRed>
                            <LogOutIcon className="w-5 h-5" /> Logout
                        </DropdownMenuButton>
                      </ul>
                    </div>
                  )}
              </div>
            </>
          ) : (
            <div className="space-x-2 flex items-center">
              <Link to="/login" className="px-4 py-2 rounded-lg hover:bg-border transition-colors">Login</Link>
              <Link to="/register" className="bg-secondary px-4 py-2 rounded-lg hover:bg-primary transition-colors text-white font-semibold">Sign Up</Link>
              <a href="#" className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-white font-semibold">Buy Now</a>
            </div>
          )}
        </div>
      </header>

      <Modal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleLogoutConfirm}
        title="Confirm Logout"
      >
        <p>Are you sure you want to log out?</p>
      </Modal>
    </>
  );
};

export default Header;