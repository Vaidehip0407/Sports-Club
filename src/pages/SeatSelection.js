import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, collection, addDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import StadiumInfo from '../components/StadiumInfo';
import LiveBookingActivity from '../components/LiveBookingActivity';
import StadiumLayout from '../components/StadiumLayout';
import DetailedSeatMap from '../components/DetailedSeatMap';
import CategorySeatView from '../components/CategorySeatView';
import PriceComparison from '../components/PriceComparison';
import FullStadiumView from '../components/FullStadiumView';

const SeatSelection = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [event, setEvent] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [seatMap, setSeatMap] = useState({});
  const [realTimeData, setRealTimeData] = useState({});
  const [viewMode, setViewMode] = useState('overview'); // 'overview', 'detailed', 'category'

  useEffect(() => {
    fetchEvent();
  }, [eventId]);

  // Debug logging
  useEffect(() => {
    if (event) {
      console.log('Event loaded:', event);
      console.log('Seating layout:', event.seatingLayout);
    }
  }, [event]);

  // Real-time updates simulation
  useEffect(() => {
    if (event) {
      const interval = setInterval(() => {
        setRealTimeData(prev => {
          const updated = { ...prev };
          Object.keys(event.seatingLayout || {}).forEach(category => {
            const current = updated[category] || event.seatingLayout[category];
            const randomChange = Math.floor(Math.random() * 3);
            updated[category] = {
              ...current,
              available: Math.max(0, current.available - randomChange),
              booked: current.total - (current.available - randomChange)
            };
          });
          return updated;
        });
      }, 15000); // Update every 15 seconds

      return () => clearInterval(interval);
    }
  }, [event]);

  const fetchEvent = async () => {
    try {
      const eventDoc = await getDoc(doc(db, 'events', eventId));
      if (eventDoc.exists()) {
        const eventData = { id: eventDoc.id, ...eventDoc.data() };
        setEvent(eventData);
        setRealTimeData(eventData.seatingLayout || {});
        
        // Generate seat map for visual representation
        generateSeatMap(eventData.seatingLayout);
        
        // Set default category to the first available one
        if (eventData.seatingLayout) {
          const firstCategory = Object.keys(eventData.seatingLayout)[0];
          setSelectedCategory(firstCategory);
        }
      } else {
        toast.error('Event not found');
        navigate('/events');
      }
    } catch (error) {
      console.error('Error fetching event:', error);
      toast.error('Error loading event');
    } finally {
      setLoading(false);
    }
  };

  const generateSeatMap = (seatingLayout) => {
    const map = {};
    Object.entries(seatingLayout || {}).forEach(([category, details]) => {
      map[category] = {
        rows: Math.ceil(details.total / 20), // 20 seats per row
        seatsPerRow: 20,
        occupiedSeats: generateOccupiedSeats(details.total - details.available, details.total)
      };
    });
    setSeatMap(map);
  };

  const generateOccupiedSeats = (occupied, total) => {
    const occupiedSet = new Set();
    while (occupiedSet.size < occupied) {
      occupiedSet.add(Math.floor(Math.random() * total));
    }
    return occupiedSet;
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSelectedSeats([]); // Clear selected seats when changing category
  };

  const handleSeatSelect = (seatData) => {
    setSelectedSeats(prev => [...prev, seatData]);
  };

  const handleSeatDeselect = (seatId) => {
    setSelectedSeats(prev => prev.filter(seat => seat.id !== seatId));
  };

  const handleSeatClick = (seatNumber) => {
    if (selectedSeats.some(seat => seat.display === seatNumber)) {
      // Deselect seat
      setSelectedSeats(prev => prev.filter(seat => seat.display !== seatNumber));
    } else if (selectedSeats.length < 6) {
      // Select seat (max 6 seats)
      const price = currentCategoryData.price;
      setSelectedSeats(prev => [...prev, {
        id: `${selectedCategory}-${seatNumber}`,
        category: selectedCategory,
        display: seatNumber,
        price: price
      }]);
    } else {
      toast.warning('Maximum 6 seats can be selected');
    }
  };

  const renderSeatMap = () => {
    if (!selectedCategory || !seatMap[selectedCategory]) return null;

    const { rows, seatsPerRow, occupiedSeats } = seatMap[selectedCategory];
    const seatElements = [];

    for (let row = 0; row < rows; row++) {
      const rowSeats = [];
      for (let seat = 0; seat < seatsPerRow; seat++) {
        const seatIndex = row * seatsPerRow + seat;
        const seatNumber = `${selectedCategory.substring(0, 1)}${row + 1}-${seat + 1}`;
        const isOccupied = occupiedSeats.has(seatIndex);
        const isSelected = selectedSeats.some(s => s.display === seatNumber);
        
        if (seatIndex < (realTimeData[selectedCategory]?.total || 0)) {
          rowSeats.push(
            <button
              key={seatNumber}
              onClick={() => !isOccupied && handleSeatClick(seatNumber)}
              disabled={isOccupied}
              className={`w-8 h-8 m-1 rounded text-xs font-bold transition-all ${
                isSelected
                  ? 'bg-emerald-500 text-white shadow-lg transform scale-110'
                  : isOccupied
                  ? 'bg-red-400 text-white cursor-not-allowed'
                  : 'bg-gray-200 hover:bg-emerald-200 hover:scale-105'
              }`}
              title={`Seat ${seatNumber} ${isOccupied ? '(Occupied)' : '(Available)'}`}
            >
              {seat + 1}
            </button>
          );
        }
      }
      
      seatElements.push(
        <div key={row} className="flex justify-center items-center mb-2">
          <span className="w-8 text-sm font-medium text-gray-600 mr-2">{String.fromCharCode(65 + row)}</span>
          {rowSeats}
          <span className="w-8 text-sm font-medium text-gray-600 ml-2">{String.fromCharCode(65 + row)}</span>
        </div>
      );
    }

    return (
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="text-center mb-4">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-2 px-8 rounded-lg inline-block font-bold">
            🎭 STAGE / FIELD 🎭
          </div>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {seatElements}
        </div>
        
        {/* Legend */}
        <div className="flex justify-center items-center mt-6 space-x-6 text-sm">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-gray-200 rounded mr-2"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-emerald-500 rounded mr-2"></div>
            <span>Selected</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-red-400 rounded mr-2"></div>
            <span>Occupied</span>
          </div>
        </div>
      </div>
    );
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      toast.error('Please select seats');
      return;
    }

    // Navigate to payment page instead of direct booking
    const totalPrice = selectedSeats && selectedSeats.length > 0 
      ? selectedSeats.reduce((sum, seat) => sum + (seat.price || 0), 0) 
      : 0;
    const bookingData = {
      eventId: eventId,
      eventName: event.eventName,
      stadium: event.stadium,
      seats: selectedSeats,
      totalPrice: totalPrice,
      eventDate: event.date
    };

    // Store booking data in sessionStorage for payment page
    sessionStorage.setItem('pendingBooking', JSON.stringify(bookingData));
    
    // Navigate to payment page
    navigate(`/payment/${eventId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Event Not Found</h2>
          <button
            onClick={() => navigate('/events')}
            className="bg-emerald-500 text-white px-6 py-2 rounded-lg hover:bg-emerald-600"
          >
            Back to Events
          </button>
        </div>
      </div>
    );
  }

  const currentCategoryData = realTimeData[selectedCategory] || event.seatingLayout?.[selectedCategory] || {};
  const currentCategoryPrice = currentCategoryData.price || event.price;
  const currentCategoryAvailable = currentCategoryData.available || 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stadium Information */}
        <StadiumInfo event={event} />

        {/* Live Booking Activity */}
        <LiveBookingActivity eventId={eventId} />

        {/* Price Comparison */}
        <PriceComparison event={event} selectedSeats={selectedSeats} />

        {/* Event Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.eventName}</h1>
              <p className="text-xl text-gray-600 mb-1">{event.teams}</p>
              <div className="flex items-center text-gray-500 mb-2">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                {event.stadium}, {event.location}
              </div>
              <div className="flex items-center text-gray-500">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0h6m-6 0l-2 2m8-2l2 2m-2-2v6a2 2 0 01-2 2H8a2 2 0 01-2-2v-6" />
                </svg>
                {new Date(event.date).toLocaleDateString()} at {new Date(event.date).toLocaleTimeString()}
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-emerald-600">₹{currentCategoryPrice.toLocaleString()}</p>
              <p className="text-sm text-gray-600">per ticket</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seating Categories */}
          <div className="lg:col-span-2">
            {/* View Mode Selector */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Choose Your Booking Method</h3>
                <div className="text-sm text-gray-600">Select how you want to book tickets</div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <button
                  onClick={() => {
                    // Quick booking - direct to payment with quantity selector
                    const quantity = prompt('How many tickets do you want to book? (Max 10)', '1');
                    const ticketCount = parseInt(quantity);
                    
                    if (!ticketCount || ticketCount < 1 || ticketCount > 10) {
                      alert('Please enter a valid number between 1 and 10');
                      return;
                    }
                    
                    const seats = [];
                    for (let i = 1; i <= ticketCount; i++) {
                      seats.push({
                        id: `${event.eventName}-quick-${i}`,
                        category: 'General',
                        display: `General Admission ${i}`,
                        price: event.price
                      });
                    }
                    
                    const quickBookingData = {
                      eventId: eventId,
                      eventName: event.eventName,
                      stadium: event.stadium,
                      seats: seats,
                      totalPrice: event.price * ticketCount,
                      eventDate: event.date
                    };
                    
                    sessionStorage.setItem('pendingBooking', JSON.stringify(quickBookingData));
                    navigate(`/payment/${eventId}`);
                  }}
                  className="p-6 rounded-lg border-2 border-emerald-500 bg-emerald-50 hover:bg-emerald-100 transition-all"
                >
                  <div className="text-center">
                    <div className="text-3xl mb-3">⚡</div>
                    <div className="font-semibold text-lg mb-2">Quick Booking</div>
                    <div className="text-sm text-gray-600 mb-3">Book multiple tickets instantly</div>
                    <div className="text-emerald-600 font-bold text-xl">₹{event.price} per ticket</div>
                  </div>
                </button>
                
                <button
                  onClick={() => setViewMode('overview')}
                  className={`p-6 rounded-lg border-2 transition-all ${
                    viewMode === 'overview'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-3">🎯</div>
                    <div className="font-semibold text-lg mb-2">Choose Seats</div>
                    <div className="text-sm text-gray-600 mb-3">Select specific seats and categories</div>
                    <div className="text-blue-600 font-bold">Custom Pricing</div>
                  </div>
                </button>
              </div>
              
              {viewMode === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <button
                    onClick={() => setViewMode('overview')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      viewMode === 'overview'
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">🏟️</div>
                      <div className="font-semibold">Stadium Overview</div>
                      <div className="text-sm text-gray-600">See full stadium layout</div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setViewMode('fullstadium')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      viewMode === 'fullstadium'
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">🎪</div>
                      <div className="font-semibold">Full Stadium</div>
                      <div className="text-sm text-gray-600">Select any seat from entire stadium</div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setViewMode('detailed')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      viewMode === 'detailed'
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">🎯</div>
                      <div className="font-semibold">Detailed Map</div>
                      <div className="text-sm text-gray-600">Individual seat selection</div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setViewMode('category')}
                    disabled={!selectedCategory}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      viewMode === 'category'
                        ? 'border-emerald-500 bg-emerald-50'
                        : !selectedCategory
                        ? 'border-gray-200 bg-gray-100 cursor-not-allowed'
                        : 'border-gray-200 hover:border-emerald-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">🎫</div>
                      <div className="font-semibold">Category View</div>
                      <div className="text-sm text-gray-600">Focus on selected category</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Render based on view mode */}
            {viewMode === 'overview' && (
              <>
                {/* Stadium Layout Visualization */}
                <StadiumLayout 
                  event={event} 
                  selectedCategory={selectedCategory} 
                  onCategorySelect={handleCategoryChange} 
                />
                
                {/* Seating Categories Selection */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                  <h2 className="text-2xl font-semibold mb-6">Select Seating Category</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {event.seatingLayout && Object.keys(event.seatingLayout).length > 0 ? (
                      Object.entries(event.seatingLayout).map(([category, details]) => {
                        const liveData = realTimeData[category] || details;
                        const occupancyPercentage = ((liveData.total - liveData.available) / liveData.total) * 100;
                        
                        return (
                          <div
                            key={category}
                            onClick={() => handleCategoryChange(category)}
                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all relative hover-lift ${
                              selectedCategory === category
                                ? 'border-emerald-500 bg-emerald-50 shadow-lg'
                                : 'border-gray-200 hover:border-emerald-300 hover:shadow-md'
                            }`}
                          >
                            {/* Live indicator */}
                            <div className="absolute top-2 right-2 flex items-center">
                              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-1"></div>
                              <span className="text-xs text-green-600 font-medium">LIVE</span>
                            </div>
                            
                            <div className="flex justify-between items-start mb-3">
                              <h3 className="font-semibold text-lg">{category}</h3>
                              <span className="text-emerald-600 font-bold text-lg">₹{liveData.price.toLocaleString()}</span>
                            </div>
                            
                            <div className="text-sm text-gray-600 mb-3">
                              <div className="flex justify-between mb-1">
                                <span>Available:</span>
                                <span className="font-medium text-emerald-600">{liveData.available.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between mb-2">
                                <span>Total:</span>
                                <span className="font-medium">{liveData.total.toLocaleString()}</span>
                              </div>
                              
                              {/* Occupancy bar */}
                              <div className="w-full bg-gray-200 rounded-full h-3 relative overflow-hidden">
                                <div
                                  className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-3 rounded-full transition-all duration-1000"
                                  style={{ width: `${100 - occupancyPercentage}%` }}
                                ></div>
                                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
                                  {(100 - occupancyPercentage).toFixed(1)}% Available
                                </div>
                              </div>
                            </div>
                            
                            {/* Quick stats */}
                            <div className="flex justify-between text-xs text-gray-500">
                              <span>🔥 {Math.floor(Math.random() * 20) + 5} people viewing</span>
                              <span>⚡ {Math.floor(Math.random() * 10) + 2} just booked</span>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="col-span-2 text-center py-8">
                        <div className="text-gray-500 mb-4">
                          <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <p className="text-lg font-medium">Loading seating categories...</p>
                          <p className="text-sm">Please wait while we fetch the latest seat availability</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Interactive Seat Map for Overview Mode */}
                {selectedCategory && (
                  <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold">Select Your Seats - {selectedCategory}</h3>
                      <div className="flex items-center text-sm text-emerald-600">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></div>
                        Real-time availability
                      </div>
                    </div>
                    
                    {renderSeatMap()}
                    
                    {selectedSeats.length > 0 && (
                      <div className="mt-6 bg-emerald-50 border border-emerald-200 p-4 rounded-lg">
                        <h4 className="font-semibold text-emerald-800 mb-3 flex items-center">
                          <span className="mr-2">🎫</span>
                          Selected Seats ({selectedSeats.length}/6):
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedSeats.map(seat => (
                            <div key={seat.id || seat} className="bg-emerald-200 text-emerald-800 px-3 py-2 rounded-full text-sm font-medium flex items-center">
                              {seat.display || seat}
                              <button
                                onClick={() => seat.id ? handleSeatDeselect(seat.id) : handleSeatClick(seat)}
                                className="ml-2 text-emerald-600 hover:text-emerald-800 font-bold"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                        <div className="mt-3 text-sm text-emerald-700">
                          💡 Click on seats to select/deselect. Maximum 6 seats allowed.
                        </div>
                      </div>
                    )}

                    {/* Quick Selection Buttons */}
                    <div className="mt-6">
                      <h4 className="text-lg font-semibold mb-3">Quick Select:</h4>
                      <div className="grid grid-cols-6 gap-3">
                        {[1, 2, 3, 4, 5, 6].map(num => (
                          <button
                            key={num}
                            onClick={() => {
                              setSelectedSeats([]);
                              // Auto-select best available seats with varied pricing
                              const seats = [];
                              for (let i = 0; i < num; i++) {
                                const basePrice = currentCategoryPrice;
                                const priceVariation = Math.floor(Math.random() * 1000) - 500; // ±500 variation
                                seats.push({
                                  id: `${selectedCategory}-auto-${i}`,
                                  category: selectedCategory,
                                  display: `${selectedCategory.substring(0, 1)}${Math.floor(i/10) + 1}-${(i % 10) + 1}`,
                                  price: Math.max(basePrice + priceVariation, basePrice * 0.8)
                                });
                              }
                              setSelectedSeats(seats);
                            }}
                            disabled={num > currentCategoryAvailable}
                            className={`p-3 rounded-lg border-2 font-semibold transition-all ${
                              selectedSeats.length === num
                                ? 'border-emerald-500 bg-emerald-500 text-white shadow-lg'
                                : num > currentCategoryAvailable
                                ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'border-gray-300 hover:border-emerald-400 hover:bg-emerald-50 hover:shadow-md'
                            }`}
                          >
                            {num} {num === 1 ? 'Seat' : 'Seats'}
                          </button>
                        ))}
                      </div>
                      <p className="text-sm text-gray-600 mt-2">
                        💡 Quick select will automatically choose the best available seats for you
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}

            {viewMode === 'fullstadium' && (
              <FullStadiumView
                event={event}
                selectedSeats={selectedSeats}
                onSeatSelect={handleSeatSelect}
                onSeatDeselect={handleSeatDeselect}
              />
            )}

            {viewMode === 'detailed' && (
              <DetailedSeatMap
                event={event}
                selectedSeats={selectedSeats}
                onSeatSelect={handleSeatSelect}
                onSeatDeselect={handleSeatDeselect}
              />
            )}

            {viewMode === 'category' && selectedCategory && (
              <CategorySeatView
                category={selectedCategory}
                categoryData={currentCategoryData}
                selectedSeats={selectedSeats}
                onSeatSelect={handleSeatSelect}
                onSeatDeselect={handleSeatDeselect}
              />
            )}
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Booking Summary</h3>
                <div className="flex items-center text-sm text-emerald-600">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></div>
                  Live Pricing
                </div>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-medium">{selectedCategory || 'None selected'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Selected Seats:</span>
                  <span className="font-medium">{selectedSeats.length}</span>
                </div>
                {selectedSeats.length > 0 && (
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600 mb-2">Your Seats:</div>
                    <div className="space-y-2">
                      {selectedSeats.map(seat => (
                        <div key={seat.id} className="flex justify-between items-center bg-white p-2 rounded border">
                          <span className="font-medium text-sm">{seat.display}</span>
                          <span className="text-emerald-600 font-bold">₹{seat.price.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Price per ticket:</span>
                  <span className="font-medium">
                    {selectedSeats.length > 0 
                      ? `₹${Math.min(...selectedSeats.map(s => s.price)).toLocaleString()} - ₹${Math.max(...selectedSeats.map(s => s.price)).toLocaleString()}`
                      : `₹${currentCategoryPrice.toLocaleString()}`
                    }
                  </span>
                </div>
                
                {/* Real-time availability warning */}
                {selectedCategory && currentCategoryAvailable < 10 && (
                  <div className="bg-red-50 border border-red-200 p-3 rounded-lg">
                    <div className="flex items-center text-red-700 text-sm">
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      Only {currentCategoryAvailable} seats left!
                    </div>
                  </div>
                )}
                
                <hr className="border-gray-200" />
                <div className="flex justify-between text-xl font-bold">
                  <span>Total:</span>
                  <span className="text-emerald-600">
                    ₹{selectedSeats && selectedSeats.length > 0 
                      ? selectedSeats.reduce((sum, seat) => sum + (seat.price || 0), 0).toLocaleString() 
                      : '0'
                    }
                  </span>
                </div>
                
                {selectedSeats.length > 0 && (
                  <div className="text-sm text-gray-500 text-center">
                    💳 Secure payment • 🔒 Instant confirmation
                  </div>
                )}
              </div>

              <button
                onClick={handleBooking}
                disabled={selectedSeats.length === 0}
                className={`w-full py-4 px-6 rounded-xl font-bold transition-all duration-300 transform mb-4 ${
                  selectedSeats.length === 0
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:shadow-lg hover:scale-105'
                }`}
              >
                🎫 Proceed to Payment ({selectedSeats.length} {selectedSeats.length === 1 ? 'seat' : 'seats'})
              </button>

              <button
                onClick={() => navigate(`/event/${eventId}`)}
                className="w-full border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-xl hover:bg-gray-50 transition-colors"
              >
                ← Back to Event
              </button>
              
              {/* Trust indicators */}
              <div className="mt-4 text-center text-xs text-gray-500">
                <div className="flex items-center justify-center space-x-4">
                  <span>🔒 SSL Secured</span>
                  <span>💯 Guaranteed</span>
                  <span>⚡ Instant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;