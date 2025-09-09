
import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext.js';

interface ProtectedRouteProps {
  children: React.ReactElement;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const auth = useContext(AuthContext);

  if (auth?.isLoading) {
    // Optional: show a loading spinner while checking auth status
    return <div className="flex justify-center items-center h-full"><div className="w-16 h-16 border-4 border-t-transparent border-secondary rounded-full animate-spin"></div></div>;
  }

  if (!auth?.currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;