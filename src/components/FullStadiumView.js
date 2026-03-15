import React, { useState, useEffect } from 'react';

const FullStadiumView = ({ event, selectedSeats, onSeatSelect, onSeatDeselect }) => {
  const [stadiumSeats, setStadiumSeats] = useState({});
  const [hoveredSeat, setHoveredSeat] = useState(null);

  useEffect(() => {
    generateStadiumSeats();
  }, [event]);

  const generateStadiumSeats = () => {
    const seats = {};
    
    // Generate seats for each category with different sections
    Object.entries(event.seatingLayout || {}).forEach(([category, data], categoryIndex) => {
      seats[category] = {};
      
      // Each category has multiple sections arranged around the stadium
      const sectionsPerCategory = 4;
      const seatsPerSection = Math.ceil(data.total / sectionsPerCategory);
      
      for (let section = 1; section <= sectionsPerCategory; section++) {
        seats[category][section] = {};
        
        const rowsInSection = Math.ceil(Math.sqrt(seatsPerSection / 20)); // Roughly 20 seats per row
        const seatsPerRow = Math.ceil(seatsPerSection / rowsInSection);
        
        for (let row = 1; row <= rowsInSection; row++) {
          seats[category][section][row] = {};
          
          for (let seat = 1; seat <= seatsPerRow; seat++) {
            const seatId = `${category}-S${section}-R${row}-${seat}`;
            const basePrice = data.price;
            
            // Price variation based on location
            let price = basePrice;
            if (row <= 3) price = Math.floor(basePrice * 1.4); // Front rows
            else if (row <= 6) price = Math.floor(basePrice * 1.2); // Premium rows
            else if (seat >= 8 && seat <= 12) price = Math.floor(basePrice * 1.1); // Center seats
            else if (row > rowsInSection - 3) price = Math.floor(basePrice * 0.9); // Back rows
            
            // Random occupancy
            const isOccupied = Math.random() < (1 - data.available / data.total);
            
            seats[category][section][row][seat] = {
              id: seatId,
              price: price,
              isOccupied: isOccupied,
              category: category,
              section: section,
              row: row,
              seat: seat,
              display: `${category.substring(0, 3)}-S${section}R${row}S${seat}`
            };
          }
        }
      }
    });
    
    setStadiumSeats(seats);
  };

  const handleSeatClick = (seatData) => {
    if (seatData.isOccupied) return;
    
    const isSelected = selectedSeats.some(s => s.id === seatData.id);
    
    if (isSelected) {
      onSeatDeselect(seatData.id);
    } else {
      if (selectedSeats.length >= 8) {
        alert('Maximum 8 seats can be selected');
        return;
      }
      onSeatSelect(seatData);
    }
  };

  const getSeatColor = (seatData) => {
    if (seatData.isOccupied) return 'bg-red-400';
    if (selectedSeats.some(s => s.id === seatData.id)) return 'bg-emerald-500';
    if (seatData.price > event.seatingLayout[seatData.category].price * 1.3) return 'bg-yellow-300';
    if (seatData.price > event.seatingLayout[seatData.category].price * 1.1) return 'bg-blue-200';
    return 'bg-gray-200';
  };

  const renderStadiumSection = (category, section, position) => {
    const sectionSeats = stadiumSeats[category]?.[section] || {};
    
    return (
      <div 
        key={`${category}-${section}`}
        className={`absolute ${position} transform-gpu`}
        style={{ fontSize: '6px' }}
      >
        {/* Section Label */}
        <div className="text-center mb-1">
          <div className="bg-gray-800 text-white px-1 py-0.5 rounded text-xs font-bold">
            {category} S{section}
          </div>
        </div>
        
        {/* Seats Grid */}
        <div className="space-y-px">
          {Object.entries(sectionSeats).map(([rowNum, rowSeats]) => (
            <div key={rowNum} className="flex space-x-px">
              {Object.entries(rowSeats).map(([seatNum, seatData]) => {
                const isSelected = selectedSeats.some(s => s.id === seatData.id);
                const isHovered = hoveredSeat === seatData.id;
                
                return (
                  <button
                    key={seatData.id}
                    onClick={() => handleSeatClick(seatData)}
                    onMouseEnter={() => setHoveredSeat(seatData.id)}
                    onMouseLeave={() => setHoveredSeat(null)}
                    disabled={seatData.isOccupied}
                    className={`w-2 h-2 rounded-sm transition-all duration-200 ${
                      getSeatColor(seatData)
                    } ${
                      isSelected ? 'transform scale-150 z-10 shadow-lg' : ''
                    } ${
                      isHovered && !seatData.isOccupied ? 'transform scale-125' : ''
                    } ${
                      seatData.isOccupied ? 'cursor-not-allowed opacity-60' : 'cursor-pointer hover:opacity-80'
                    }`}
                    title={`${seatData.display}\nPrice: ₹${seatData.price.toLocaleString()}\n${seatData.isOccupied ? 'Occupied' : 'Available'}`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderFullStadium = () => {
    const categories = Object.keys(event.seatingLayout || {});
    
    return (
      <div className="relative w-full h-[600px] bg-gradient-to-b from-green-100 to-green-200 rounded-xl overflow-hidden border-4 border-gray-300">
        {/* Playing Field */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-40 h-24 bg-green-400 rounded-lg border-2 border-green-600 flex items-center justify-center shadow-lg">
            <div className="text-sm font-bold text-green-800">PLAYING FIELD</div>
          </div>
        </div>
        
        {/* Stadium Sections arranged in circular pattern */}
        {categories.map((category, categoryIndex) => {
          const sections = [];
          const radius = 140 + (categoryIndex * 35); // Different radius for each category
          
          // Create 4 sections per category around the stadium
          for (let section = 1; section <= 4; section++) {
            const angle = (section - 1) * 90; // 90 degrees per section
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;
            
            let position = '';
            if (angle === 0) position = 'top-1/2 right-4'; // East
            else if (angle === 90) position = 'bottom-4 left-1/2'; // South
            else if (angle === 180) position = 'top-1/2 left-4'; // West
            else if (angle === 270) position = 'top-4 left-1/2'; // North
            
            sections.push(
              <div
                key={`${category}-${section}`}
                className="absolute"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`
                }}
              >
                {renderStadiumSection(category, section, position)}
              </div>
            );
          }
          
          return sections;
        })}
        
        {/* Hover Info Panel */}
        {hoveredSeat && (
          <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-lg border z-20">
            <div className="text-sm font-semibold">
              {stadiumSeats[hoveredSeat.split('-')[0]]?.[hoveredSeat.split('-')[1]?.substring(1)]?.[hoveredSeat.split('-')[2]?.substring(1)]?.[hoveredSeat.split('-')[3]]?.display}
            </div>
            <div className="text-xs text-gray-600">
              Price: ₹{stadiumSeats[hoveredSeat.split('-')[0]]?.[hoveredSeat.split('-')[1]?.substring(1)]?.[hoveredSeat.split('-')[2]?.substring(1)]?.[hoveredSeat.split('-')[3]]?.price.toLocaleString()}
            </div>
          </div>
        )}
        
        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg">
          <div className="text-xs font-bold mb-2">Seat Legend</div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-300 rounded mr-2"></div>
              <span>Premium (High Price)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-200 rounded mr-2"></div>
              <span>Standard Plus</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-gray-200 rounded mr-2"></div>
              <span>Standard</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-emerald-500 rounded mr-2"></div>
              <span>Selected</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-400 rounded mr-2"></div>
              <span>Occupied</span>
            </div>
          </div>
        </div>
        
        {/* Stadium Info */}
        <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-lg">
          <div className="text-sm font-bold">{event.stadium}</div>
          <div className="text-xs text-gray-600">Capacity: {event.capacity?.toLocaleString()}</div>
          <div className="text-xs text-gray-600">Available: {Object.values(event.seatingLayout || {}).reduce((sum, cat) => sum + (cat.available || 0), 0).toLocaleString()}</div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-800">Full Stadium View</h3>
        <div className="text-sm text-gray-600">
          Click any available seat to select • Max 8 seats
        </div>
      </div>
      
      {renderFullStadium()}
      
      {/* Selected Seats Summary */}
      {selectedSeats.length > 0 && (
        <div className="mt-6 bg-emerald-50 border border-emerald-200 p-4 rounded-lg">
          <h4 className="font-semibold text-emerald-800 mb-3">
            Selected Seats ({selectedSeats.length}/8):
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {selectedSeats.map(seat => (
              <div key={seat.id} className="bg-white p-2 rounded border flex justify-between items-center">
                <span className="text-sm font-medium">{seat.display}</span>
                <div className="text-right">
                  <div className="text-xs text-emerald-600 font-bold">₹{seat.price.toLocaleString()}</div>
                  <button
                    onClick={() => onSeatDeselect(seat.id)}
                    className="text-xs text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-center">
            <div className="text-lg font-bold text-emerald-600">
              Total: ₹{selectedSeats && selectedSeats.length > 0 ? selectedSeats.reduce((sum, seat) => sum + (seat.price || 0), 0).toLocaleString() : '0'}
            </div>
          </div>
        </div>
      )}
      
      <div className="mt-4 text-center text-sm text-gray-600">
        <p>💡 Tip: Hover over seats to see details • Different colors indicate different price ranges</p>
        <p>🎯 Front rows and center seats have premium pricing</p>
      </div>
    </div>
  );
};

export default FullStadiumView;