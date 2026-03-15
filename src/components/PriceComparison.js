import React from 'react';

const PriceComparison = ({ event, selectedSeats }) => {
  const calculateCategoryStats = () => {
    const stats = {};
    
    Object.entries(event.seatingLayout || {}).forEach(([category, data]) => {
      const basePrice = data.price;
      stats[category] = {
        name: category,
        basePrice: basePrice,
        minPrice: Math.floor(basePrice * 0.8),
        maxPrice: Math.floor(basePrice * 1.5),
        available: data.available,
        total: data.total,
        occupancy: ((data.total - data.available) / data.total * 100).toFixed(1)
      };
    });
    
    return stats;
  };

  const categoryStats = calculateCategoryStats();
  const totalSelectedPrice = selectedSeats && selectedSeats.length > 0 
    ? selectedSeats.reduce((sum, seat) => sum + (seat.price || 0), 0) 
    : 0;
  const averageSelectedPrice = selectedSeats && selectedSeats.length > 0 
    ? totalSelectedPrice / selectedSeats.length 
    : 0;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-800">Price Comparison & Stats</h3>
        <div className="text-sm text-gray-600">
          Compare prices across categories
        </div>
      </div>

      {/* Selected Seats Summary */}
      {selectedSeats && selectedSeats.length > 0 && (
        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-lg mb-6">
          <h4 className="font-semibold text-emerald-800 mb-3">Your Selection Summary</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{selectedSeats ? selectedSeats.length : 0}</div>
              <div className="text-gray-600">Seats Selected</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">₹{totalSelectedPrice.toLocaleString()}</div>
              <div className="text-gray-600">Total Price</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">₹{Math.round(averageSelectedPrice).toLocaleString()}</div>
              <div className="text-gray-600">Avg per Seat</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">
                {selectedSeats && selectedSeats.length > 0 ? 
                  `₹${Math.min(...selectedSeats.map(s => s.price || 0)).toLocaleString()} - ₹${Math.max(...selectedSeats.map(s => s.price || 0)).toLocaleString()}` :
                  '₹0'
                }
              </div>
              <div className="text-gray-600">Price Range</div>
            </div>
          </div>
        </div>
      )}

      {/* Category Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold">Category</th>
              <th className="text-center py-3 px-4 font-semibold">Price Range</th>
              <th className="text-center py-3 px-4 font-semibold">Base Price</th>
              <th className="text-center py-3 px-4 font-semibold">Available</th>
              <th className="text-center py-3 px-4 font-semibold">Occupancy</th>
              <th className="text-center py-3 px-4 font-semibold">Value Rating</th>
            </tr>
          </thead>
          <tbody>
            {Object.values(categoryStats).map((category, index) => {
              const valueRating = category.basePrice < 3000 ? 5 : category.basePrice < 5000 ? 4 : category.basePrice < 8000 ? 3 : 2;
              const isPopular = parseFloat(category.occupancy) > 70;
              
              return (
                <tr key={category.name} className={`border-b border-gray-100 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <div className="font-medium">{category.name}</div>
                      {isPopular && (
                        <span className="ml-2 bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">🔥 Popular</span>
                      )}
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="text-sm">
                      ₹{category.minPrice.toLocaleString()} - ₹{category.maxPrice.toLocaleString()}
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="font-semibold text-emerald-600">
                      ₹{category.basePrice.toLocaleString()}
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className={`font-medium ${category.available < 100 ? 'text-red-600' : 'text-green-600'}`}>
                      {category.available.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500">
                      of {category.total.toLocaleString()}
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="flex items-center justify-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className={`h-2 rounded-full ${
                            parseFloat(category.occupancy) > 80 ? 'bg-red-500' : 
                            parseFloat(category.occupancy) > 60 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${category.occupancy}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium">{category.occupancy}%</span>
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="flex justify-center">
                      {Array.from({ length: 5 }, (_, i) => (
                        <span
                          key={i}
                          className={`text-lg ${i < valueRating ? 'text-yellow-400' : 'text-gray-300'}`}
                        >
                          ⭐
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Price Insights */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
          <div className="flex items-center mb-2">
            <span className="text-blue-600 text-lg mr-2">💡</span>
            <span className="font-semibold text-blue-800">Best Value</span>
          </div>
          <div className="text-sm text-blue-700">
            {Object.values(categoryStats).length > 0 
              ? Object.values(categoryStats).reduce((best, current) => 
                  current.basePrice < best.basePrice ? current : best, Object.values(categoryStats)[0]
                ).name 
              : 'N/A'
            } offers the best price-to-experience ratio
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
          <div className="flex items-center mb-2">
            <span className="text-yellow-600 text-lg mr-2">⚡</span>
            <span className="font-semibold text-yellow-800">Limited Availability</span>
          </div>
          <div className="text-sm text-yellow-700">
            {Object.values(categoryStats).filter(cat => cat.available < 500).length} categories have limited seats remaining
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
          <div className="flex items-center mb-2">
            <span className="text-green-600 text-lg mr-2">🎯</span>
            <span className="font-semibold text-green-800">Recommendation</span>
          </div>
          <div className="text-sm text-green-700">
            Book now! Prices may increase as availability decreases
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceComparison;