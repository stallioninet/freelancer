
import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

interface RecruiterProtectedRouteProps {
  children: React.ReactElement;
}

const RecruiterProtectedRoute: React.FC<RecruiterProtectedRouteProps> = ({ children }) => {
  const auth = useContext(AuthContext);

  if (auth?.isLoading) {
    return <div className="flex justify-center items-center h-full"><div className="w-16 h-16 border-4 border-t-transparent border-secondary rounded-full animate-spin"></div></div>;
  }

  if (!auth?.currentUser || auth.currentUser.role !== 'recruiter') {
    return <Navigate to="/recruiter/login" replace />;
  }

  return children;
};

export default RecruiterProtectedRoute;