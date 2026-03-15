import React from 'react';
import { useAuth } from '../context/AuthContext';

const UserDebugInfo = () => {
  const { currentUser, userRole, loading } = useAuth();

  if (!currentUser) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-black bg-opacity-80 text-white p-4 rounded-lg text-sm z-50">
      <div className="font-bold mb-2">Debug Info:</div>
      <div>Email: {currentUser.email}</div>
      <div>Role: {userRole || 'Loading...'}</div>
      <div>UID: {currentUser.uid}</div>
      <div>Loading: {loading ? 'Yes' : 'No'}</div>
    </div>
  );
};

export default UserDebugInfo;