import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from '../context/AuthContext';

const EventDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ticketQuantity, setTicketQuantity] = useState(1);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const eventDoc = await getDoc(doc(db, 'events', id));
      if (eventDoc.exists()) {
        setEvent({ id: eventDoc.id, ...eventDoc.data() });
      } else {
        console.error('Event not found');
      }
    } catch (error) {
      console.error('Error fetching event:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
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

  const handleBookTicket = () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    // Create booking data with selected quantity
    const seats = [];
    for (let i = 1; i <= ticketQuantity; i++) {
      seats.push({
        id: `${event.eventName}-general-${i}`,
        category: 'General',
        display: `General Admission ${i}`,
        price: event.price
      });
    }
    
    const bookingData = {
      eventId: id,
      eventName: event.eventName,
      stadium: event.stadium,
      seats: seats,
      totalPrice: event.price * ticketQuantity,
      eventDate: event.date
    };
    
    // Store in sessionStorage and navigate to payment
    sessionStorage.setItem('pendingBooking', JSON.stringify(bookingData));
    navigate(`/payment/${id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Event Not Found</h2>
          <p className="text-gray-600 mb-4">The event you're looking for doesn't exist.</p>
          <Link to="/events" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Browse Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link
            to="/events"
            className="inline-flex items-center text-primary hover:text-blue-700"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Events
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Event Header */}
          <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-8">
            <div className="flex justify-between items-start">
              <div>
                <span className="inline-block bg-white bg-opacity-20 text-white px-3 py-1 rounded-full text-sm font-medium mb-4">
                  {event.sportType}
                </span>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">{event.eventName}</h1>
                <p className="text-xl opacity-90">{event.teams}</p>
              </div>
            </div>
          </div>

          {/* Event Details */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Left Column */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Event Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <div>
                        <p className="font-medium">{formatDate(event.date)}</p>
                        <p className="text-sm text-gray-600">{formatTime(event.date)}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <div>
                        <p className="font-medium">{event.stadium}</p>
                        <p className="text-sm text-gray-600">Venue</p>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <div>
                        <p className="font-medium">₹{event.price}</p>
                        <p className="text-sm text-gray-600">Per Ticket</p>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 4v12l-4-2-4 2V4M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <div>
                        <p className="font-medium">{event.totalSeats} seats</p>
                        <p className="text-sm text-gray-600">Total Available</p>
                      </div>
                    </div>
                  </div>
                </div>

                {event.description && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">About This Event</h3>
                    <p className="text-gray-600 leading-relaxed">{event.description}</p>
                  </div>
                )}
              </div>

              {/* Right Column - Booking Card */}
              <div>
                <div className="bg-gray-50 rounded-lg p-6 sticky top-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Book Your Tickets</h3>
                  
                  {/* Ticket Quantity Selector */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Number of Tickets
                    </label>
                    <div className="flex items-center justify-between bg-white rounded-lg border border-gray-300 p-2">
                      <button
                        onClick={() => setTicketQuantity(Math.max(1, ticketQuantity - 1))}
                        className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-gray-600"
                      >
                        -
                      </button>
                      <div className="flex-1 text-center">
                        <span className="text-2xl font-bold text-gray-900">{ticketQuantity}</span>
                        <div className="text-sm text-gray-500">
                          {ticketQuantity === 1 ? 'ticket' : 'tickets'}
                        </div>
                      </div>
                      <button
                        onClick={() => setTicketQuantity(Math.min(10, ticketQuantity + 1))}
                        className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-gray-600"
                      >
                        +
                      </button>
                    </div>
                    <div className="text-xs text-gray-500 mt-2 text-center">
                      Maximum 10 tickets per booking
                    </div>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Price per ticket:</span>
                      <span className="font-semibold">₹{event.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Quantity:</span>
                      <span className="font-semibold">{ticketQuantity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Available Seats:</span>
                      <span className="font-semibold">{event.totalSeats}</span>
                    </div>
                    <hr className="border-gray-300" />
                    <div className="flex justify-between text-lg font-bold">
                      <span className="text-gray-900">Total Amount:</span>
                      <span className="text-emerald-600">₹{(event.price * ticketQuantity).toLocaleString()}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleBookTicket}
                    disabled={ticketQuantity > event.totalSeats}
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                      ticketQuantity > event.totalSeats
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-primary text-white hover:bg-blue-700'
                    }`}
                  >
                    {currentUser 
                      ? ticketQuantity > event.totalSeats 
                        ? 'Not enough seats available'
                        : `Book ${ticketQuantity} ${ticketQuantity === 1 ? 'Ticket' : 'Tickets'} - ₹${(event.price * ticketQuantity).toLocaleString()}`
                      : 'Login to Book'
                    }
                  </button>

                  {!currentUser && (
                    <p className="text-sm text-gray-600 text-center mt-3">
                      <Link to="/register" className="text-primary hover:text-blue-700">
                        Create an account
                      </Link> to book tickets
                    </p>
                  )}
                  
                  {/* Quick quantity buttons */}
                  <div className="mt-4">
                    <div className="text-sm font-medium text-gray-700 mb-2">Quick Select:</div>
                    <div className="grid grid-cols-5 gap-2">
                      {[1, 2, 4, 6, 8].map(qty => (
                        <button
                          key={qty}
                          onClick={() => setTicketQuantity(qty)}
                          className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                            ticketQuantity === qty
                              ? 'bg-primary text-white'
                              : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          {qty}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetailsPage;