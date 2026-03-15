import React from 'react';

const StadiumLayout = ({ event, selectedCategory, onCategorySelect }) => {
  const getStadiumSVG = () => {
    // Different stadium layouts based on sport type
    switch (event.sportType?.toLowerCase()) {
      case 'cricket':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-64">
            {/* Cricket field */}
            <ellipse cx="200" cy="150" rx="80" ry="60" fill="#4ade80" stroke="#22c55e" strokeWidth="2"/>
            <rect x="190" y="140" width="20" height="20" fill="#8b5cf6" stroke="#7c3aed" strokeWidth="1"/>
            
            {/* Seating sections */}
            <path d="M 50 50 Q 200 20 350 50 L 350 100 Q 200 70 50 100 Z" 
                  fill={selectedCategory === 'VIP Box' ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect('VIP Box')}/>
            <text x="200" y="75" textAnchor="middle" className="text-xs font-bold fill-gray-700">VIP Box</text>
            
            <path d="M 30 100 Q 200 60 370 100 L 370 140 Q 200 100 30 140 Z" 
                  fill={selectedCategory === 'Premium' ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect('Premium')}/>
            <text x="200" y="120" textAnchor="middle" className="text-xs font-bold fill-gray-700">Premium</text>
            
            <path d="M 20 160 Q 200 120 380 160 L 380 200 Q 200 160 20 200 Z" 
                  fill={selectedCategory === 'Club' ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect('Club')}/>
            <text x="200" y="180" textAnchor="middle" className="text-xs font-bold fill-gray-700">Club</text>
            
            <path d="M 10 220 Q 200 180 390 220 L 390 260 Q 200 220 10 260 Z" 
                  fill={selectedCategory === 'Upper Tier' ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect('Upper Tier')}/>
            <text x="200" y="240" textAnchor="middle" className="text-xs font-bold fill-gray-700">Upper Tier</text>
          </svg>
        );
      
      case 'football':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-64">
            {/* Football field */}
            <rect x="100" y="75" width="200" height="150" fill="#4ade80" stroke="#22c55e" strokeWidth="2"/>
            <circle cx="200" cy="150" r="30" fill="none" stroke="#22c55e" strokeWidth="2"/>
            <rect x="90" y="120" width="20" height="60" fill="none" stroke="#22c55e" strokeWidth="2"/>
            <rect x="290" y="120" width="20" height="60" fill="none" stroke="#22c55e" strokeWidth="2"/>
            
            {/* Seating sections */}
            <rect x="50" y="25" width="300" height="30" 
                  fill={selectedCategory === 'Diamond Club' ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect('Diamond Club')}/>
            <text x="200" y="45" textAnchor="middle" className="text-xs font-bold fill-gray-700">Diamond Club</text>
            
            <rect x="30" y="65" width="50" height="170" 
                  fill={selectedCategory === 'Club Level' ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect('Club Level')}/>
            <text x="55" y="155" textAnchor="middle" className="text-xs font-bold fill-gray-700" transform="rotate(-90 55 155)">Club Level</text>
            
            <rect x="320" y="65" width="50" height="170" 
                  fill={selectedCategory === 'Premium' ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect('Premium')}/>
            <text x="345" y="155" textAnchor="middle" className="text-xs font-bold fill-gray-700" transform="rotate(90 345 155)">Premium</text>
            
            <rect x="50" y="245" width="300" height="30" 
                  fill={selectedCategory === 'Lower Tier' ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect('Lower Tier')}/>
            <text x="200" y="265" textAnchor="middle" className="text-xs font-bold fill-gray-700">Lower Tier</text>
          </svg>
        );
      
      case 'basketball':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-64">
            {/* Basketball court */}
            <rect x="120" y="100" width="160" height="100" fill="#d97706" stroke="#92400e" strokeWidth="2"/>
            <circle cx="200" cy="150" r="25" fill="none" stroke="#92400e" strokeWidth="2"/>
            <rect x="110" y="135" width="20" height="30" fill="none" stroke="#92400e" strokeWidth="2"/>
            <rect x="270" y="135" width="20" height="30" fill="none" stroke="#92400e" strokeWidth="2"/>
            
            {/* Seating sections */}
            <path d="M 80 60 L 320 60 L 300 90 L 100 90 Z" 
                  fill={selectedCategory === 'Courtside' ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect('Courtside')}/>
            <text x="200" y="80" textAnchor="middle" className="text-xs font-bold fill-gray-700">Courtside</text>
            
            <path d="M 60 90 L 100 90 L 100 210 L 60 210 Z" 
                  fill={selectedCategory === 'Club Box' ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect('Club Box')}/>
            <text x="80" y="155" textAnchor="middle" className="text-xs font-bold fill-gray-700" transform="rotate(-90 80 155)">Club Box</text>
            
            <path d="M 300 90 L 340 90 L 340 210 L 300 210 Z" 
                  fill={selectedCategory === 'Lower Bowl' ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect('Lower Bowl')}/>
            <text x="320" y="155" textAnchor="middle" className="text-xs font-bold fill-gray-700" transform="rotate(90 320 155)">Lower Bowl</text>
            
            <path d="M 100 210 L 300 210 L 320 240 L 80 240 Z" 
                  fill={selectedCategory === 'Upper Level' ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect('Upper Level')}/>
            <text x="200" y="230" textAnchor="middle" className="text-xs font-bold fill-gray-700">Upper Level</text>
          </svg>
        );
      
      default:
        return (
          <svg viewBox="0 0 400 300" className="w-full h-64">
            {/* Generic stadium */}
            <ellipse cx="200" cy="150" rx="100" ry="75" fill="#4ade80" stroke="#22c55e" strokeWidth="2"/>
            
            {/* Seating sections */}
            <path d="M 50 50 Q 200 20 350 50 L 350 100 Q 200 70 50 100 Z" 
                  fill={selectedCategory === Object.keys(event.seatingLayout || {})[0] ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect(Object.keys(event.seatingLayout || {})[0])}/>
            
            <path d="M 30 100 Q 200 60 370 100 L 370 200 Q 200 160 30 200 Z" 
                  fill={selectedCategory === Object.keys(event.seatingLayout || {})[1] ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect(Object.keys(event.seatingLayout || {})[1])}/>
            
            <path d="M 10 220 Q 200 180 390 220 L 390 260 Q 200 220 10 260 Z" 
                  fill={selectedCategory === Object.keys(event.seatingLayout || {})[2] ? '#10b981' : '#e5e7eb'} 
                  stroke="#374151" strokeWidth="2" className="cursor-pointer hover:fill-emerald-200"
                  onClick={() => onCategorySelect(Object.keys(event.seatingLayout || {})[2])}/>
          </svg>
        );
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-800">Stadium Layout</h3>
        <div className="text-sm text-gray-600">
          Click on sections to select category
        </div>
      </div>
      
      <div className="bg-gradient-to-b from-blue-50 to-green-50 p-6 rounded-lg">
        {getStadiumSVG()}
      </div>
      
      <div className="mt-4 text-center text-sm text-gray-600">
        <div className="flex items-center justify-center space-x-6">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-gray-200 rounded mr-2"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-emerald-500 rounded mr-2"></div>
            <span>Selected Category</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StadiumLayout;