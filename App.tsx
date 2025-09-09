
import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Outlet, useLocation, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext.js';
import { AuthProvider } from './contexts/AuthContext.js';
import { ChatProvider } from './contexts/ChatContext.js';
import ProtectedRoute from './components/ProtectedRoute.js';
import AdminProtectedRoute from './components/AdminProtectedRoute.js';
import RecruiterProtectedRoute from './components/RecruiterProtectedRoute.js';

import Dashboard from './pages/Dashboard.js';
import ProjectsList from './pages/ProjectsList.js';
import FreelancersList from './pages/FreelancersList.js';
import PostProject from './pages/PostProject.js';
import Login from './pages/Login.js';
import Register from './pages/Register.js';
import ProjectDetails from './pages/ProjectDetails.js';
import Profile from './pages/Profile.js';
import Membership from './pages/Membership.js';
import AccountAnalytics from './pages/AccountAnalytics.js';
import Finances from './pages/Finances.js';
import Settings from './pages/Settings.js';
import Messages from './pages/Messages.js';
import MyProjects from './pages/MyProjects.js';
import AdminLogin from './pages/admin/AdminLogin.js';
import AdminDashboard from './pages/admin/AdminDashboard.js';
import DashboardHome from './pages/admin/DashboardHome.js';
import UserManagement from './pages/admin/UserManagement.js';
import ProjectManagement from './pages/admin/ProjectManagement.js';
import AdminSettings from './pages/admin/AdminSettings.js';
import VerificationManagement from './pages/admin/VerificationManagement.js';
import RecruiterLogin from './pages/RecruiterLogin.js';
import RecruiterDashboard from './pages/RecruiterDashboard.js';
import RecruiterDashboardHome from './pages/RecruiterDashboardHome.js';
import RecruiterProjects from './pages/RecruiterProjects.js';
import RecruiterClients from './pages/RecruiterClients.js';
import RecruiterCandidates from './pages/RecruiterCandidates.js';


import Header from './components/Header.js';
import ChatManager from './components/chat/ChatManager.js';

/**
 * @component AppLayout
 * @description Defines the main layout structure for authenticated user pages, including the header and a content area.
 * It conditionally adjusts padding for the messages page.
 * @returns {React.ReactElement} The main application layout.
 */
const AppLayout: React.FC = () => {
  const location = useLocation();
  const isMessagesPage = location.pathname.startsWith('/messages');

  return (
    <>
      <Header />
      <main className={`flex-1 overflow-y-auto ${isMessagesPage ? 'p-0' : 'p-8'}`}>
        <Outlet />
      </main>
      <ChatManager />
    </>
  );
};

/**
 * @component App
 * @description The root component of the application. It sets up all context providers (Theme, Auth, Chat)
 * and defines the application's routing structure using BrowserRouter. It includes public routes, protected user routes,
 * and separate protected routes for admin and recruiter dashboards.
 * @returns {React.ReactElement} The fully configured application with routing.
 */
const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ChatProvider>
          <BrowserRouter>
            <div className="flex flex-col h-screen bg-background text-text-primary">
              <Routes>
                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={
                  <AdminProtectedRoute>
                    <AdminDashboard />
                  </AdminProtectedRoute>
                }>
                  <Route path="dashboard" element={<DashboardHome />} />
                  <Route path="users" element={<UserManagement />} />
                  <Route path="projects" element={<ProjectManagement />} />
                  <Route path="verifications" element={<VerificationManagement />} />
                  <Route path="settings" element={<AdminSettings />} />
                  {/* Redirect /admin to /admin/dashboard */}
                  <Route index element={<Navigate to="dashboard" replace />} />
                </Route>

                {/* Recruiter Routes */}
                <Route path="/recruiter/login" element={<RecruiterLogin />} />
                <Route path="/recruiter" element={
                  <RecruiterProtectedRoute>
                    <RecruiterDashboard />
                  </RecruiterProtectedRoute>
                }>
                  <Route path="dashboard" element={<RecruiterDashboardHome />} />
                  <Route path="projects" element={<RecruiterProjects />} />
                  <Route path="clients" element={<RecruiterClients />} />
                  <Route path="candidates" element={<RecruiterCandidates />} />
                  <Route path="messages" element={<Messages />} />
                  <Route path="messages/:conversationId" element={<Messages />} />
                  <Route index element={<Navigate to="dashboard" replace />} />
                </Route>

                {/* Routes without the main layout */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Routes with the main layout */}
                <Route element={
                  <div className="flex-1 flex flex-col overflow-hidden relative">
                      <AppLayout />
                  </div>
                }>
                  {/* Public routes */}
                  <Route path="/projects" element={<ProjectsList />} />
                  <Route path="/project/:projectId" element={<ProjectDetails />} />
                  <Route path="/freelancers" element={<FreelancersList />} />
                  <Route path="/profile/:userId" element={<Profile />} />

                  {/* Protected Routes */}
                  <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                  <Route path="/post-project" element={<ProtectedRoute><PostProject /></ProtectedRoute>} />
                  <Route path="/my-projects" element={<ProtectedRoute><MyProjects /></ProtectedRoute>} />
                  <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                  <Route path="/membership" element={<ProtectedRoute><Membership /></ProtectedRoute>} />
                  <Route path="/account-analytics" element={<ProtectedRoute><AccountAnalytics /></ProtectedRoute>} />
                  <Route path="/finances" element={<ProtectedRoute><Finances /></ProtectedRoute>} />
                  <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                  <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
                  <Route path="/messages/:conversationId" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
                </Route>
              </Routes>
            </div>
          </BrowserRouter>
        </ChatProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;