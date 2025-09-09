import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

interface AdminProtectedRouteProps {
  children: React.ReactElement;
}

const AdminProtectedRoute: React.FC<AdminProtectedRouteProps> = ({ children }) => {
  const auth = useContext(AuthContext);

  if (auth?.isLoading) {
    return <div className="flex justify-center items-center h-full"><div className="w-16 h-16 border-4 border-t-transparent border-secondary rounded-full animate-spin"></div></div>;
  }

  if (!auth?.currentUser || auth.currentUser.role !== 'admin') {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default AdminProtectedRoute;