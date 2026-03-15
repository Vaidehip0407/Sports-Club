import React, { useState } from 'react';
import { setupSampleData } from '../utils/setupSampleData';
import { toast } from 'react-toastify';

const SetupButton = () => {
  const [loading, setLoading] = useState(false);
  const [setupComplete, setSetupComplete] = useState(false);

  const handleSetup = async () => {
    setLoading(true);
    try {
      toast.info('Setting up demo data... This may take a moment.');
      const success = await setupSampleData();
      if (success) {
        setSetupComplete(true);
        toast.success('🎉 Demo data setup complete! You can now:');
        setTimeout(() => {
          toast.info('👨‍💼 Login as Admin: admin@demo.com / admin123');
        }, 1000);
        setTimeout(() => {
          toast.info('👤 Login as User: user@demo.com / user123');
        }, 2000);
        setTimeout(() => {
          toast.info('🎫 Browse events and make bookings!');
        }, 3000);
      } else {
        toast.error('Setup failed. Please check your Firebase configuration.');
      }
    } catch (error) {
      console.error('Setup error:', error);
      toast.error('Setup failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (setupComplete) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <div className="bg-green-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Setup Complete!
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-white rounded-xl shadow-lg p-4 max-w-sm">
        <div className="text-center mb-4">
          <h3 className="font-bold text-dark mb-2">🚀 Demo Setup</h3>
          <p className="text-sm text-gray-600 mb-3">
            Click to add sample events and create demo accounts
          </p>
        </div>
        
        <button
          onClick={handleSetup}
          disabled={loading}
          className="w-full bg-gradient-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Setting up...
            </div>
          ) : (
            '🚀 Setup Demo Data'
          )}
        </button>
        
        <div className="mt-3 text-xs text-gray-500 text-center">
          <p>Demo Accounts:</p>
          <p>Admin: admin@demo.com</p>
          <p>User: user@demo.com</p>
        </div>
      </div>
    </div>
  );
};

export default SetupButton;