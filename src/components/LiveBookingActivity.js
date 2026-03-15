import React, { useState, useEffect } from 'react';

const LiveBookingActivity = ({ eventId }) => {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    // Simulate real-time booking activities
    const generateActivity = () => {
      const names = ['Rahul', 'Priya', 'Amit', 'Sneha', 'Vikash', 'Anita', 'Rohit', 'Kavya'];
      const locations = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Pune', 'Hyderabad', 'Kolkata'];
      const categories = ['VIP Box', 'Premium', 'Club', 'Upper Tier', 'Lower Tier'];
      
      const activity = {
        id: Date.now() + Math.random(),
        name: names[Math.floor(Math.random() * names.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        category: categories[Math.floor(Math.random() * categories.length)],
        seats: Math.floor(Math.random() * 4) + 1,
        timestamp: new Date(),
        type: Math.random() > 0.3 ? 'booked' : 'viewing'
      };

      setActivities(prev => [activity, ...prev.slice(0, 4)]); // Keep only 5 activities
    };

    // Generate initial activities
    for (let i = 0; i < 3; i++) {
      setTimeout(() => generateActivity(), i * 1000);
    }

    // Continue generating activities
    const interval = setInterval(generateActivity, 8000 + Math.random() * 7000);

    return () => clearInterval(interval);
  }, [eventId]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">🔥 Live Booking Activity</h3>
        <div className="flex items-center text-sm text-red-500">
          <div className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></div>
          Live
        </div>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className={`p-3 rounded-lg border-l-4 transition-all duration-500 ${
              activity.type === 'booked'
                ? 'bg-emerald-50 border-emerald-400'
                : 'bg-blue-50 border-blue-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 ${
                  activity.type === 'booked' ? 'bg-emerald-500' : 'bg-blue-500'
                }`}>
                  {activity.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-800">
                    <span className="font-semibold">{activity.name}</span> from {activity.location}
                  </div>
                  <div className="text-xs text-gray-600">
                    {activity.type === 'booked' ? (
                      <>
                        🎫 Booked <span className="font-medium">{activity.seats} seat{activity.seats > 1 ? 's' : ''}</span> in {activity.category}
                      </>
                    ) : (
                      <>
                        👀 Viewing {activity.category} section
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="text-xs text-gray-500">
                {Math.floor((new Date() - activity.timestamp) / 1000)}s ago
              </div>
            </div>
          </div>
        ))}
      </div>

      {activities.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          <div className="animate-pulse">Loading live activity...</div>
        </div>
      )}

      <div className="mt-4 text-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-orange-100 to-red-100 text-sm">
          <span className="mr-2">⚡</span>
          <span className="font-medium text-orange-700">
            {Math.floor(Math.random() * 50) + 20} people are currently viewing this event
          </span>
        </div>
      </div>
    </div>
  );
};

export default LiveBookingActivity;