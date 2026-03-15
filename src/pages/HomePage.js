import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs, query, limit, orderBy } from 'firebase/firestore';
import { db } from '../firebase/config';
import EventCard from '../components/EventCard';
import FirebaseStatus from '../components/FirebaseStatus';

const HomePage = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedEvents();
  }, []);

  const fetchFeaturedEvents = async () => {
    try {
      // Add timeout to prevent hanging
      const q = query(
        collection(db, 'events'),
        orderBy('date', 'asc'),
        limit(3) // Reduced from 6 to 3 for faster loading
      );
      
      const querySnapshot = await Promise.race([
        getDocs(q),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 8000))
      ]);
      
      const events = [];
      querySnapshot.forEach((doc) => {
        events.push({ id: doc.id, ...doc.data() });
      });
      setFeaturedEvents(events);
    } catch (error) {
      console.error('Error fetching events:', error);
      // Set empty array on error to prevent infinite loading
      setFeaturedEvents([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-sports">
      {/* Firebase Status */}
      <FirebaseStatus />
      
      {/* Hero Section with Optimized Animations */}
      <section className="relative min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 overflow-hidden">
        {/* Simplified Background Elements */}
        <div className="absolute inset-0">
          {/* Reduced Sports Icons */}
          <div className="absolute top-20 left-10 text-4xl opacity-20">⚽</div>
          <div className="absolute top-40 right-20 text-4xl opacity-15">🏏</div>
          <div className="absolute bottom-32 left-20 text-4xl opacity-10">🏀</div>
          <div className="absolute bottom-20 right-10 text-4xl opacity-25">🎾</div>
          
          {/* Simple Circles */}
          <div className="absolute top-1/4 left-1/4 w-16 h-16 bg-emerald-200 rounded-full opacity-20"></div>
          <div className="absolute bottom-1/4 right-1/4 w-12 h-12 bg-teal-200 rounded-full opacity-30"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen">
            {/* Left Content */}
            <div className="text-gray-800 space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                  Choose Your
                  <span className="block text-transparent bg-clip-text bg-gradient-primary">
                    Turf
                  </span>
                </h1>
                <h2 className="text-3xl md:text-4xl font-semibold text-emerald-700">
                  Play Your Game.
                </h2>
              </div>
              
              <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
                Book premium sports venues across the country. 
                From cricket grounds to football fields - find your perfect playing space.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/events"
                  className="bg-gradient-primary text-white px-8 py-4 rounded-xl text-lg font-bold hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-center"
                >
                  Book Now
                </Link>
                <Link
                  to="/about"
                  className="border-2 border-emerald-500 text-emerald-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-emerald-50 transition-all duration-300 text-center"
                >
                  Learn More
                </Link>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600">1200+</div>
                  <div className="text-gray-500 text-sm">Sports Venues</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600">97%</div>
                  <div className="text-gray-500 text-sm">Customer Satisfaction</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600">24/7</div>
                  <div className="text-gray-500 text-sm">Booking Support</div>
                </div>
              </div>
            </div>
            
            {/* Right Content - Booking Form */}
            <div className="lg:flex lg:justify-end">
              <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md border border-emerald-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Quick Booking</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Sport Type</label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                      <option>Select Sport</option>
                      <option>🏏 Cricket</option>
                      <option>⚽ Football</option>
                      <option>🏀 Basketball</option>
                      <option>🎾 Tennis</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                    <input 
                      type="text" 
                      placeholder="Enter your city"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                      <input 
                        type="date" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Time</label>
                      <input 
                        type="time" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full bg-gradient-primary text-white py-4 px-6 rounded-xl font-bold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  >
                    Search Venues
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Empowering Sports Through
              <span className="block text-emerald-600">Innovation and Convenience</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our innovative app gives everyone, no matter their skill level, access to sports 
              venues and coaching that was previously only available to professionals.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group">
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-emerald-100">
                <div className="bg-emerald-500 text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Premium Venues</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our mission is to make access to sports venues more convenient and 
                  more exciting than ever.
                </p>
              </div>
            </div>

            {/* Service 2 */}
            <div className="group">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-8 h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-teal-100">
                <div className="bg-teal-500 text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Instant Booking</h3>
                <p className="text-gray-600 leading-relaxed">
                  Book your favorite sports venue instantly with our easy-to-use 
                  booking system available 24/7.
                </p>
              </div>
            </div>

            {/* Service 3 */}
            <div className="group">
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-cyan-100">
                <div className="bg-cyan-500 text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Quality Assured</h3>
                <p className="text-gray-600 leading-relaxed">
                  All our venues are verified and maintained to the highest standards 
                  for the best playing experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="py-20 bg-gradient-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Events</h2>
              <p className="text-xl text-gray-600">Don't miss these exciting upcoming matches</p>
            </div>
            <Link
              to="/events"
              className="bg-gradient-primary text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              View All Events →
            </Link>
          </div>
          
          {loading ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-600 text-lg">Loading amazing events...</p>
            </div>
          ) : featuredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-8xl mb-6">🏟️</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">No Events Available</h3>
              <p className="text-gray-600 mb-8">Events will be added soon. Stay tuned!</p>
              <Link
                to="/contact"
                className="bg-gradient-primary text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Sports Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Popular Sports</h2>
            <p className="text-xl text-gray-600">Choose from a wide variety of sports venues</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Cricket', icon: '🏏', color: 'from-orange-400 to-red-500', venues: '450+' },
              { name: 'Football', icon: '⚽', color: 'from-emerald-400 to-teal-500', venues: '320+' },
              { name: 'Basketball', icon: '🏀', color: 'from-amber-400 to-orange-500', venues: '180+' },
              { name: 'Tennis', icon: '🎾', color: 'from-cyan-400 to-blue-500', venues: '250+' }
            ].map((sport) => (
              <div key={sport.name} className="group cursor-pointer">
                <div className={`bg-gradient-to-br ${sport.color} p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300 transform hover:scale-105 group-hover:-translate-y-2`}>
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">{sport.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{sport.name}</h3>
                  <p className="text-white opacity-90 text-sm">{sport.venues} venues</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-10"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Fuel Your Passion with Our Full Service Experience</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join thousands of sports enthusiasts who trust SportsTix for their venue booking needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-emerald-600 px-8 py-4 rounded-xl text-lg font-bold hover:bg-emerald-50 transition-all duration-300 transform hover:scale-105"
            >
              Get Started Today
            </Link>
            <Link
              to="/events"
              className="border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-emerald-600 transition-all duration-300 transform hover:scale-105"
            >
              Browse Venues
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;