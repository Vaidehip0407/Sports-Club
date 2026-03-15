import React, { useState, useEffect } from 'react';

const DetailedSeatMap = ({ event, selectedSeats, onSeatSelect, onSeatDeselect }) => {
  const [seatPricing, setSeatPricing] = useState({});
  const [occupiedSeats, setOccupiedSeats] = useState(new Set());

  useEffect(() => {
    generateDetailedSeatPricing();
    generateOccupiedSeats();
  }, [event]);

  const generateDetailedSeatPricing = () => {
    const pricing = {};
    
    // Define seat pricing based on location and category
    const basePrices = {
      'VIP Box': { base: 8000, premium: 12000, corner: 6000 },
      'Premium': { base: 5000, premium: 7000, corner: 4000 },
      'Club': { base: 3500, premium: 4500, corner: 3000 },
      'Upper Tier': { base: 2800, premium: 3200, corner: 2500 },
      'Lower Tier': { base: 2000, premium: 2500, corner: 1800 },
      'General': { base: 1200, premium: 1500, corner: 1000 }
    };

    Object.keys(event.seatingLayout || {}).forEach(category => {
      pricing[category] = {};
      const categoryPrices = basePrices[category] || basePrices['General'];
      
      // Generate pricing for each section within category
      for (let section = 1; section <= 8; section++) {
        pricing[category][section] = {};
        
        for (let row = 1; row <= 15; row++) {
          pricing[category][section][row] = {};
          
          for (let seat = 1; seat <= 20; seat++) {
            let price = categoryPrices.base;
            
            // Premium pricing for center sections and front rows
            if ((section >= 3 && section <= 6) && row <= 5) {
              price = categoryPrices.premium;
            }
            // Corner pricing for side sections
            else if ((section === 1 || section === 2 || section === 7 || section === 8) && row > 10) {
              price = categoryPrices.corner;
            }
            // Center seat premium
            else if (seat >= 8 && seat <= 12 && row <= 8) {
              price = Math.floor(price * 1.2);
            }
            
            pricing[category][section][row][seat] = price;
          }
        }
      }
    });
    
    setSeatPricing(pricing);
  };

  const generateOccupiedSeats = () => {
    const occupied = new Set();
    
    Object.keys(event.seatingLayout || {}).forEach(category => {
      const totalSeats = event.seatingLayout[category].total;
      const availableSeats = event.seatingLayout[category].available;
      const occupiedCount = totalSeats - availableSeats;
      
      // Randomly occupy seats
      for (let i = 0; i < occupiedCount; i++) {
        const section = Math.floor(Math.random() * 8) + 1;
        const row = Math.floor(Math.random() * 15) + 1;
        const seat = Math.floor(Math.random() * 20) + 1;
        occupied.add(`${category}-${section}-${row}-${seat}`);
      }
    });
    
    setOccupiedSeats(occupied);
  };

  const getSeatPrice = (category, section, row, seat) => {
    return seatPricing[category]?.[section]?.[row]?.[seat] || event.seatingLayout?.[category]?.price || 0;
  };

  const getSeatId = (category, section, row, seat) => {
    return `${category}-${section}-${row}-${seat}`;
  };

  const handleSeatClick = (category, section, row, seat) => {
    const seatId = getSeatId(category, section, row, seat);
    const price = getSeatPrice(category, section, row, seat);
    
    if (occupiedSeats.has(seatId)) {
      return; // Can't select occupied seat
    }
    
    if (selectedSeats.some(s => s.id === seatId)) {
      onSeatDeselect(seatId);
    } else {
      if (selectedSeats.length >= 6) {
        alert('Maximum 6 seats can be selected');
        return;
      }
      onSeatSelect({
        id: seatId,
        category,
        section,
        row,
        seat,
        price,
        display: `${category.substring(0, 3).toUpperCase()}-S${section}-R${row}-${seat}`
      });
    }
  };

  const renderStadiumSection = (category, sectionNumber, position) => {
    if (!seatPricing[category]) return null;
    
    const rows = 15;
    const seatsPerRow = 20;
    
    return (
      <div 
        key={`${category}-${sectionNumber}`}
        className={`absolute ${position} transform-gpu`}
        style={{ fontSize: '8px' }}
      >
        <div className="text-center mb-1">
          <div className="bg-gray-800 text-white px-2 py-1 rounded text-xs font-bold">
            {category} - Section {sectionNumber}
          </div>
        </div>
        
        <div className="grid gap-px" style={{ gridTemplateColumns: `repeat(${seatsPerRow}, 1fr)` }}>
          {Array.from({ length: rows }, (_, rowIndex) => {
            const row = rowIndex + 1;
            return Array.from({ length: seatsPerRow }, (_, seatIndex) => {
              const seat = seatIndex + 1;
              const seatId = getSeatId(category, sectionNumber, row, seat);
              const price = getSeatPrice(category, sectionNumber, row, seat);
              const isOccupied = occupiedSeats.has(seatId);
              const isSelected = selectedSeats.some(s => s.id === seatId);
              
              return (
                <button
                  key={seatId}
                  onClick={() => handleSeatClick(category, sectionNumber, row, seat)}
                  disabled={isOccupied}
                  className={`w-3 h-3 m-px rounded-sm text-xs font-bold transition-all duration-200 ${
                    isSelected
                      ? 'bg-emerald-500 text-white shadow-lg transform scale-110 z-10'
                      : isOccupied
                      ? 'bg-red-400 text-white cursor-not-allowed opacity-60'
                      : price > 5000
                      ? 'bg-yellow-300 hover:bg-yellow-400 text-gray-800'
                      : price > 3000
                      ? 'bg-blue-200 hover:bg-blue-300 text-gray-800'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                  } hover:scale-105`}
                  title={`${category} - Section ${sectionNumber} - Row ${row} - Seat ${seat}\nPrice: ₹${price.toLocaleString()}\n${isOccupied ? 'Occupied' : 'Available'}`}
                >
                  {seat}
                </button>
              );
            });
          }).flat()}
        </div>
      </div>
    );
  };

  const renderStadiumLayout = () => {
    const categories = Object.keys(event.seatingLayout || {});
    
    return (
      <div className="relative w-full h-96 bg-gradient-to-b from-green-100 to-green-200 rounded-lg overflow-hidden">
        {/* Playing Field */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-32 h-20 bg-green-400 rounded-lg border-2 border-green-600 flex items-center justify-center">
            <div className="text-xs font-bold text-green-800">FIELD</div>
          </div>
        </div>
        
        {/* Stadium Sections */}
        {categories.map((category, categoryIndex) => {
          const sections = [];
          
          // Create 8 sections around the stadium
          for (let section = 1; section <= 8; section++) {
            const angle = (section - 1) * 45; // 360/8 = 45 degrees per section
            const radius = 120 + (categoryIndex * 25); // Different radius for each category
            
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;
            
            const position = `top-1/2 left-1/2`;
            const transform = `translate(${x}px, ${y}px) rotate(${angle + 90}deg)`;
            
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
                {renderStadiumSection(category, section, '')}
              </div>
            );
          }
          
          return sections;
        })}
        
        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg">
          <div className="text-xs font-bold mb-2">Price Legend</div>
          <div className="flex flex-col space-y-1 text-xs">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-300 rounded mr-2"></div>
              <span>Premium (₹5000+)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-200 rounded mr-2"></div>
              <span>Standard (₹3000-5000)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-gray-200 rounded mr-2"></div>
              <span>Economy (₹3000-)</span>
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
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-800">Stadium Seating Map</h3>
        <div className="text-sm text-gray-600">
          Click on individual seats to select • Hover for price details
        </div>
      </div>
      
      {renderStadiumLayout()}
      
      <div className="mt-6 text-center text-sm text-gray-600">
        <p>💡 Tip: Yellow seats are premium priced, blue are standard, and gray are economy</p>
        <p>🎯 Center sections and front rows have premium pricing</p>
      </div>
    </div>
  );
};

export default DetailedSeatMap;