import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSportIcon = (sportType) => {
    const icons = {
      'Cricket': '🏏',
      'Football': '⚽',
      'Kabaddi': '🤼',
      'Basketball': '🏀',
      'Tennis': '🎾',
      'Hockey': '🏒'
    };
    return icons[sportType] || '🏟️';
  };

  const getSportColor = (sportType) => {
    const colors = {
      'Cricket': 'from-orange-400 to-red-500',
      'Football': 'from-green-400 to-blue-500',
      'Kabaddi': 'from-purple-400 to-pink-500',
      'Basketball': 'from-yellow-400 to-orange-500',
      'Tennis': 'from-blue-400 to-indigo-500',
      'Hockey': 'from-gray-400 to-gray-600'
    };
    return colors[sportType] || 'from-primary to-secondary';
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group border border-gray-100">
      <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden">
        {event.posterUrl ? (
          <img 
            src={event.posterUrl} 
            alt={event.eventName}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${getSportColor(event.sportType)} flex items-center justify-center relative`}>
            <div className="absolute inset-0 bg-black opacity-20"></div>
            <div className="text-center text-white relative z-10">
              <div className="text-6xl mb-2 group-hover:scale-110 transition-transform duration-300">
                {getSportIcon(event.sportType)}
              </div>
              <div className="text-lg font-semibold">{event.sportType}</div>
            </div>
          </div>
        )}
        <div className="absolute top-4 right-4">
          <span className="bg-white bg-opacity-90 text-gray-800 px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            {event.sportType}
          </span>
        </div>
        <div className="absolute top-4 left-4">
          <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-bold">
            ₹{event.price}
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-dark mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {event.eventName}
          </h3>
          <p className="text-gray-600 font-medium mb-2 line-clamp-1">{event.teams}</p>
          <div className="flex items-center text-gray-500 text-sm">
            <svg className="w-4 h-4 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="line-clamp-1">{event.stadium}</span>
          </div>
        </div>
        
        <div className="flex justify-between items-center mb-6 text-sm">
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <div>
              <div className="font-semibold text-dark">{formatDate(event.date)}</div>
              <div className="text-xs text-gray-500">{formatTime(event.date)}</div>
            </div>
          </div>
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <div className="text-right">
              <div className="font-semibold text-dark">{event.totalSeats}</div>
              <div className="text-xs text-gray-500">seats</div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide">Starting from</p>
            <p className="text-2xl font-bold text-primary">₹{event.price}</p>
          </div>
          <Link
            to={`/event/${event.id}`}
            className="bg-gradient-primary text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
          >
            <span>Book Now</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;