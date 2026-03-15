import React, { useState, useEffect } from 'react';
import { auth } from '../firebase/config';
import { onAuthStateChanged } from 'firebase/auth';

const FirebaseStatus = () => {
  const [status, setStatus] = useState('checking');
  const [showStatus, setShowStatus] = useState(true);

  useEffect(() => {
    checkFirebaseConnection();
  }, []);

  const checkFirebaseConnection = async () => {
    try {
      // Simple test - just check if auth is initialized
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        // Auth is working
        setStatus('connected');
        // Auto-hide success message after 2 seconds
        setTimeout(() => {
          setShowStatus(false);
        }, 2000);
        unsubscribe();
      });
    } catch (error) {
      console.error('Firebase connection error:', error);
      setStatus('error');
    }
  };

  // Don't show anything if hidden
  if (!showStatus) {
    return null;
  }

  if (status === 'checking') {
    return null; // Don't show checking state to reduce visual clutter
  }

  if (status === 'error') {
    return (
      <div className="fixed top-4 left-4 z-50 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg max-w-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm">Firebase Setup Required</span>
          </div>
          <button 
            onClick={() => setShowStatus(false)}
            className="ml-2 text-red-700 hover:text-red-900"
          >
            ×
          </button>
        </div>
      </div>
    );
  }

  return null; // Don't show success state to reduce visual clutter
};

export default FirebaseStatus;