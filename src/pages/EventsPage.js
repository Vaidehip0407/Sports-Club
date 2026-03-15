import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, where } from 'firebase/firestore';
import { db } from '../firebase/config';
import EventCard from '../components/EventCard';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSport, setSelectedSport] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const sportTypes = ['all', 'Cricket', 'Football', 'Kabaddi', 'Basketball', 'Tennis', 'Hockey'];

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    filterEvents();
  }, [events, selectedSport, searchTerm]);

  const fetchEvents = async () => {
    try {
      const q = query(collection(db, 'events'), orderBy('date', 'asc'));
      const querySnapshot = await getDocs(q);
      const eventsData = [];
      querySnapshot.forEach((doc) => {
        eventsData.push({ id: doc.id, ...doc.data() });
      });
      setEvents(eventsData);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterEvents = () => {
    let filtered = events;

    // Filter by sport type
    if (selectedSport !== 'all') {
      filtered = filtered.filter(event => event.sportType === selectedSport);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(event =>
        event.eventName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.teams.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.stadium.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredEvents(filtered);
  };

  const getSportIcon = (sport) => {
    const icons = {
      'Cricket': '🏏',
      'Football': '⚽',
      'Kabaddi': '🤼',
      'Basketball': '🏀',
      'Tennis': '🎾',
      'Hockey': '🏒'
    };
    return icons[sport] || '🏟️';
  };

  return (
    <div className="min-h-screen bg-light">
      {/* Hero Section */}
      <section className="bg-gradient-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Sports Events</h1>
          <p className="text-xl text-gray-100 max-w-2xl mx-auto">
            Discover and book tickets for the most exciting sports events
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Search Bar */}
            <div className="flex-1">
              <div className="relative">
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search events, teams, or stadiums..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900 placeholder-gray-500"
                />
              </div>
            </div>

            {/* Sport Filter */}
            <div className="lg:w-64">
              <select
                value={selectedSport}
                onChange={(e) => setSelectedSport(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900"
              >
                {sportTypes.map(sport => (
                  <option key={sport} value={sport}>
                    {sport === 'all' ? '🏟️ All Sports' : `${getSportIcon(sport)} ${sport}`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Filter Tags */}
          <div className="flex flex-wrap gap-3 mt-6">
            {sportTypes.slice(1).map(sport => (
              <button
                key={sport}
                onClick={() => setSelectedSport(sport === selectedSport ? 'all' : sport)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedSport === sport
                    ? 'bg-gradient-primary text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>{getSportIcon(sport)}</span>
                <span>{sport}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Results Summary */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-dark">
                {selectedSport === 'all' ? 'All Events' : `${selectedSport} Events`}
              </h2>
              <p className="text-gray-600 mt-1">
                {loading ? 'Loading...' : `${filteredEvents.length} event${filteredEvents.length !== 1 ? 's' : ''} found`}
              </p>
            </div>
            
            {(selectedSport !== 'all' || searchTerm) && (
              <button
                onClick={() => {
                  setSelectedSport('all');
                  setSearchTerm('');
                }}
                className="text-primary hover:text-secondary font-medium flex items-center space-x-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Clear Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-6"></div>
            <h3 className="text-xl font-semibold text-dark mb-2">Loading Events</h3>
            <p className="text-gray-600">Finding the best sports events for you...</p>
          </div>
        ) : filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-8xl mb-6">🔍</div>
            <h3 className="text-2xl font-semibold text-dark mb-4">No Events Found</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              {searchTerm || selectedSport !== 'all' 
                ? 'Try adjusting your search criteria or browse all events.' 
                : 'No events are currently available. Check back soon for exciting sports events!'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {(searchTerm || selectedSport !== 'all') && (
                <button
                  onClick={() => {
                    setSelectedSport('all');
                    setSearchTerm('');
                  }}
                  className="bg-gradient-primary text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                >
                  View All Events
                </button>
              )}
              <a
                href="/contact"
                className="border-2 border-primary text-primary px-6 py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-300"
              >
                Contact Us
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsPage;