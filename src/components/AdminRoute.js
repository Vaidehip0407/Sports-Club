import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { currentUser, userRole, loading } = useAuth();
  
  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Checking permissions...</p>
        </div>
      </div>
    );
  }
  
  // Redirect to login if not authenticated
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  
  // Redirect to user dashboard if not admin
  if (userRole !== 'admin') {
    console.log(`Access denied: User ${currentUser.email} has role '${userRole}', but 'admin' required`);
    return <Navigate to="/dashboard" replace />;
  }
  
  console.log(`Admin access granted for user: ${currentUser.email}`);
  return children;
};

export default AdminRoute;