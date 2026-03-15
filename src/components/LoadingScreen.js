import React from 'react';

const LoadingScreen = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="text-center">
        <div className="relative">
          {/* SportsTix Logo */}
          <div className="bg-gradient-primary text-white w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          
          {/* Loading Spinner */}
          <div className="inline-flex items-center justify-center w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-2">SportsTix</h2>
        <p className="text-gray-600">Loading your sports experience...</p>
      </div>
    </div>
  );
};

export default LoadingScreen;