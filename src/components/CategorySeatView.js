import React, { useState, useEffect } from 'react';

const CategorySeatView = ({ category, categoryData, selectedSeats, onSeatSelect, onSeatDeselect }) => {
  const [sectionPricing, setSectionPricing] = useState({});
  const [occupiedSeats, setOccupiedSeats] = useState(new Set());

  useEffect(() => {
    generateSectionPricing();
    generateOccupiedSeats();
  }, [category, categoryData]);

  const generateSectionPricing = () => {
    const pricing = {};
    const basePrice = categoryData.price;
    
    // Create 4 sections (A, B, C, D) with different pricing
    ['A', 'B', 'C', 'D'].forEach(section => {
      pricing[section] = {};
      
      for (let row = 1; row <= 20; row++) {
        pricing[section][row] = {};
        
        for (let seat = 1; seat <= 25; seat++) {
          let price = basePrice;
          
          // Premium pricing logic
          if (section === 'A' || section === 'B') { // Front sections
            if (row <= 5) price = Math.floor(basePrice * 1.5); // Front rows
            else if (row <= 10) price = Math.floor(basePrice * 1.2);
          }
          
          // Center seats premium
          if (seat >= 10 && seat <= 16) {
            price = Math.floor(price * 1.1);
          }
          
          // Corner discount
          if ((seat <= 3 || seat >= 23) && row > 15) {
            price = Math.floor(price * 0.9);
          }
          
          pricing[section][row][seat] = price;
        }
      }
    });
    
    setSectionPricing(pricing);
  };

  const generateOccupiedSeats = () => {
    const occupied = new Set();
    const occupiedCount = categoryData.total - categoryData.available;
    
    // Randomly occupy seats
    for (let i = 0; i < occupiedCount / 4; i++) { // Divide by 4 sections
      const section = ['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)];
      const row = Math.floor(Math.random() * 20) + 1;
      const seat = Math.floor(Math.random() * 25) + 1;
      occupied.add(`${category}-${section}-${row}-${seat}`);
    }
    
    setOccupiedSeats(occupied);
  };

  const getSeatPrice = (section, row, seat) => {
    return sectionPricing[section]?.[row]?.[seat] || categoryData.price;
  };

  const getSeatId = (section, row, seat) => {
    return `${category}-${section}-${row}-${seat}`;
  };

  const handleSeatClick = (section, row, seat) => {
    const seatId = getSeatId(section, row, seat);
    const price = getSeatPrice(section, row, seat);
    
    if (occupiedSeats.has(seatId)) return;
    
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
        display: `${section}${row}-${seat}`
      });
    }
  };

  const renderSection = (sectionName) => {
    const rows = 20;
    const seatsPerRow = 25;
    
    return (
      <div key={sectionName} className="mb-8">
        <div className="text-center mb-4">
          <h4 className="text-lg font-semibold bg-gray-800 text-white px-4 py-2 rounded-lg inline-block">
            Section {sectionName}
          </h4>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg overflow-x-auto">
          {/* Row numbers on left */}
          <div className="flex">
            <div className="flex flex-col items-center mr-2">
              <div className="w-8 h-6 mb-1"></div> {/* Header space */}
              {Array.from({ length: rows }, (_, i) => (
                <div key={i} className="w-8 h-6 flex items-center justify-center text-xs font-medium text-gray-600">
                  {i + 1}
                </div>
              ))}
            </div>
            
            {/* Seats grid */}
            <div className="flex-1">
              {/* Seat numbers header */}
              <div className="flex mb-1">
                {Array.from({ length: seatsPerRow }, (_, i) => (
                  <div key={i} className="w-6 h-6 flex items-center justify-center text-xs font-medium text-gray-600">
                    {i + 1}
                  </div>
                ))}
              </div>
              
              {/* Seats */}
              {Array.from({ length: rows }, (_, rowIndex) => {
                const row = rowIndex + 1;
                return (
                  <div key={row} className="flex">
                    {Array.from({ length: seatsPerRow }, (_, seatIndex) => {
                      const seat = seatIndex + 1;
                      const seatId = getSeatId(sectionName, row, seat);
                      const price = getSeatPrice(sectionName, row, seat);
                      const isOccupied = occupiedSeats.has(seatId);
                      const isSelected = selectedSeats.some(s => s.id === seatId);
                      
                      // Add aisle space
                      const hasAisle = seat === 6 || seat === 20;
                      
                      return (
                        <React.Fragment key={seat}>
                          <button
                            onClick={() => handleSeatClick(sectionName, row, seat)}
                            disabled={isOccupied}
                            className={`w-6 h-6 m-px rounded text-xs font-bold transition-all duration-200 relative ${
                              isSelected
                                ? 'bg-emerald-500 text-white shadow-lg transform scale-110 z-10'
                                : isOccupied
                                ? 'bg-red-400 text-white cursor-not-allowed opacity-60'
                                : price > categoryData.price * 1.3
                                ? 'bg-yellow-300 hover:bg-yellow-400 text-gray-800'
                                : price > categoryData.price * 1.1
                                ? 'bg-blue-200 hover:bg-blue-300 text-gray-800'
                                : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                            } hover:scale-105`}
                            title={`Section ${sectionName} - Row ${row} - Seat ${seat}\nPrice: ₹${price.toLocaleString()}\n${isOccupied ? 'Occupied' : 'Available'}`}
                          >
                            {seat}
                            {/* Price indicator for premium seats */}
                            {price > categoryData.price * 1.2 && (
                              <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-500 rounded-full"></div>
                            )}
                          </button>
                          {hasAisle && <div className="w-2"></div>}
                        </React.Fragment>
                      );
                    })}
                  </div>
                );
              })}
            </div>
            
            {/* Row numbers on right */}
            <div className="flex flex-col items-center ml-2">
              <div className="w-8 h-6 mb-1"></div> {/* Header space */}
              {Array.from({ length: rows }, (_, i) => (
                <div key={i} className="w-8 h-6 flex items-center justify-center text-xs font-medium text-gray-600">
                  {i + 1}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Section pricing info */}
        <div className="mt-4 bg-white p-3 rounded-lg border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="text-center">
              <div className="font-semibold text-gray-800">Front Rows (1-5)</div>
              <div className="text-emerald-600 font-bold">₹{Math.floor(categoryData.price * 1.5).toLocaleString()}</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-gray-800">Premium (6-10)</div>
              <div className="text-blue-600 font-bold">₹{Math.floor(categoryData.price * 1.2).toLocaleString()}</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-gray-800">Standard (11-15)</div>
              <div className="text-gray-600 font-bold">₹{categoryData.price.toLocaleString()}</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-gray-800">Economy (16-20)</div>
              <div className="text-orange-600 font-bold">₹{Math.floor(categoryData.price * 0.9).toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">{category} - Detailed Seat Selection</h3>
        <div className="text-sm text-gray-600">
          Available: {categoryData.available.toLocaleString()} seats
        </div>
      </div>
      
      {/* Stage/Field indicator */}
      <div className="text-center mb-8">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-3 px-8 rounded-lg inline-block font-bold text-lg">
          🎭 STAGE / FIELD 🎭
        </div>
      </div>
      
      {/* Render all sections */}
      <div className="space-y-8">
        {['A', 'B', 'C', 'D'].map(section => renderSection(section))}
      </div>
      
      {/* Legend */}
      <div className="mt-8 bg-gray-50 p-4 rounded-lg">
        <h4 className="font-semibold mb-3">Legend</h4>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-yellow-300 rounded mr-2"></div>
            <span>Premium (Front rows)</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-200 rounded mr-2"></div>
            <span>Standard</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-gray-200 rounded mr-2"></div>
            <span>Economy</span>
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
        <div className="mt-3 text-xs text-gray-600">
          💡 Yellow dots indicate premium priced seats • Center seats (10-16) have slight premium
        </div>
      </div>
    </div>
  );
};

export default CategorySeatView;