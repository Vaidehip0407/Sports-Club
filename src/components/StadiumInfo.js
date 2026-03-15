import React, { useState, useEffect } from 'react';

const StadiumInfo = ({ event }) => {
  // Provide default values to prevent undefined errors
  const eventData = {
    stadium: event?.stadium || 'Stadium Name',
    capacity: event?.capacity || 0,
    totalSeats: event?.totalSeats || 0,
    availableSeats: event?.availableSeats || 0,
    bookedSeats: event?.bookedSeats || 0,
    location: event?.location || 'Location',
    address: event?.address || 'Address',
    weather: event?.weather || 'Weather info unavailable',
    facilities: event?.facilities || [],
    ...event
  };

  const [realTimeData, setRealTimeData] = useState({
    availableSeats: eventData.availableSeats,
    bookedSeats: eventData.bookedSeats,
    lastUpdated: new Date(),
    currentBookings: Math.floor(Math.random() * 10) + 5 // Simulated active bookings
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        ...prev,
        availableSeats: prev.availableSeats - Math.floor(Math.random() * 3),
        bookedSeats: prev.bookedSeats + Math.floor(Math.random() * 3),
        lastUpdated: new Date(),
        currentBookings: Math.floor(Math.random() * 15) + 3
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const occupancyPercentage = eventData.totalSeats > 0 
    ? ((realTimeData.bookedSeats / eventData.totalSeats) * 100).toFixed(1)
    : '0.0';

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">{eventData.stadium}</h2>
        <div className="flex items-center text-sm text-gray-500">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
          Live Updates
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Stadium Capacity */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Capacity</p>
              <p className="text-2xl font-bold text-blue-600">{eventData.capacity?.toLocaleString() || '0'}</p>
            </div>
            <div className="text-3xl">🏟️</div>
          </div>
        </div>

        {/* Available Seats */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Available Seats</p>
              <p className="text-2xl font-bold text-green-600">{realTimeData.availableSeats?.toLocaleString() || '0'}</p>
            </div>
            <div className="text-3xl">✅</div>
          </div>
        </div>

        {/* Booked Seats */}
        <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Booked Seats</p>
              <p className="text-2xl font-bold text-orange-600">{realTimeData.bookedSeats?.toLocaleString() || '0'}</p>
            </div>
            <div className="text-3xl">🎫</div>
          </div>
        </div>

        {/* Occupancy */}
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Occupancy</p>
              <p className="text-2xl font-bold text-purple-600">{occupancyPercentage}%</p>
            </div>
            <div className="text-3xl">📊</div>
          </div>
        </div>
      </div>

      {/* Stadium Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Location & Weather */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Location & Weather</h3>
          <div className="space-y-2">
            <div className="flex items-center text-gray-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {eventData.location}
            </div>
            <div className="flex items-center text-gray-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
              </svg>
              {eventData.address}
            </div>
            <div className="flex items-center text-gray-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
              {eventData.weather}
            </div>
          </div>
        </div>

        {/* Facilities */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Stadium Facilities</h3>
          <div className="grid grid-cols-2 gap-2">
            {eventData.facilities.map((facility, index) => (
              <div key={index} className="flex items-center text-gray-600">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></div>
                {facility}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Real-time Activity */}
      <div className="mt-6 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></div>
            <span className="text-sm font-medium text-gray-700">
              {realTimeData.currentBookings} people are currently booking tickets
            </span>
          </div>
          <div className="text-xs text-gray-500">
            Last updated: {realTimeData.lastUpdated.toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StadiumInfo;