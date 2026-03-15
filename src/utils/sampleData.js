// Sample data with real stadium information and proper seating
export const sampleEvents = [
  {
    id: 'event1',
    eventName: 'IPL 2025 - Royal Challengers Bangalore vs Mumbai Indians',
    sportType: 'Cricket',
    teams: 'RCB vs MI',
    stadium: 'M. Chinnaswamy Stadium',
    location: 'Bangalore, Karnataka',
    capacity: 40000,
    address: 'Queens Road, Bangalore, Karnataka 560001',
    facilities: ['Parking', 'Food Courts', 'Restrooms', 'Medical Aid', 'Security'],
    date: new Date('2025-04-15T19:30:00'),
    price: 2800,
    totalSeats: 40000,
    availableSeats: 35420,
    bookedSeats: 4580,
    description: 'Virat Kohli leads RCB against the defending champions Mumbai Indians in this thrilling IPL encounter at the iconic Chinnaswamy Stadium.',
    status: 'active',
    weather: 'Partly Cloudy, 28°C',
    lastUpdated: new Date(),
    seatingLayout: {
      'VIP Box': { price: 8000, available: 120, total: 200 },
      'Premium': { price: 5000, available: 890, total: 1200 },
      'Club': { price: 3500, available: 2340, total: 3000 },
      'Upper Tier': { price: 2800, available: 8970, total: 12000 },
      'Lower Tier': { price: 2000, available: 15600, total: 18000 },
      'General': { price: 1200, available: 7500, total: 5600 }
    }
  },
  {
    id: 'event2',
    eventName: 'Premier League - Arsenal vs Manchester City',
    sportType: 'Football',
    teams: 'Arsenal vs Manchester City',
    stadium: 'Emirates Stadium',
    location: 'London, England',
    capacity: 60704,
    address: 'Hornsey Rd, London N7 7AJ, United Kingdom',
    facilities: ['Parking', 'Arsenal Museum', 'Club Shop', 'Restaurants', 'Bars'],
    date: new Date('2025-04-20T16:30:00'),
    price: 4200,
    totalSeats: 60704,
    availableSeats: 45230,
    bookedSeats: 15474,
    description: 'Title decider! Arsenal takes on Manchester City in what could be the match of the season at the magnificent Emirates Stadium.',
    status: 'active',
    weather: 'Overcast, 15°C',
    lastUpdated: new Date(),
    seatingLayout: {
      'Diamond Club': { price: 12000, available: 45, total: 80 },
      'Club Level': { price: 8500, available: 1200, total: 1800 },
      'Premium': { price: 6000, available: 3400, total: 4500 },
      'Upper Tier': { price: 4200, available: 18500, total: 24000 },
      'Lower Tier': { price: 3200, available: 22085, total: 30324 }
    }
  },
  {
    id: 'event3',
    eventName: 'Pro Kabaddi League Final - Puneri Paltan vs Jaipur Pink Panthers',
    sportType: 'Kabaddi',
    teams: 'Puneri Paltan vs Jaipur Pink Panthers',
    stadium: 'Shree Shiv Chhatrapati Sports Complex',
    location: 'Pune, Maharashtra',
    capacity: 12000,
    address: 'Balewadi, Pune, Maharashtra 411045',
    facilities: ['Parking', 'Food Court', 'Medical Center', 'VIP Lounge'],
    date: new Date('2025-04-25T20:00:00'),
    price: 1200,
    totalSeats: 12000,
    availableSeats: 8900,
    bookedSeats: 3100,
    description: 'The ultimate kabaddi showdown! Two powerhouse teams battle for the PKL championship at Pune\'s premier sports complex.',
    status: 'active',
    weather: 'Clear, 32°C',
    lastUpdated: new Date(),
    seatingLayout: {
      'VIP': { price: 3500, available: 80, total: 120 },
      'Premium': { price: 2200, available: 450, total: 600 },
      'Gold': { price: 1500, available: 1200, total: 1800 },
      'Silver': { price: 1200, available: 3500, total: 4500 },
      'General': { price: 800, available: 3670, total: 4980 }
    }
  },
  {
    id: 'event4',
    eventName: 'NBA Playoffs - Golden State Warriors vs Los Angeles Lakers',
    sportType: 'Basketball',
    teams: 'Golden State Warriors vs LA Lakers',
    stadium: 'Chase Center',
    location: 'San Francisco, California',
    capacity: 18064,
    address: '1 Warriors Way, San Francisco, CA 94158, USA',
    facilities: ['Premium Parking', 'Restaurants', 'Bars', 'Team Store', 'VIP Lounges'],
    date: new Date('2025-05-10T21:00:00'),
    price: 6500,
    totalSeats: 18064,
    availableSeats: 12400,
    bookedSeats: 5664,
    description: 'Playoff intensity! Curry vs LeBron in a Western Conference showdown at the state-of-the-art Chase Center.',
    status: 'active',
    weather: 'Foggy, 18°C',
    lastUpdated: new Date(),
    seatingLayout: {
      'Courtside': { price: 25000, available: 12, total: 24 },
      'Club Box': { price: 15000, available: 180, total: 240 },
      'Lower Bowl': { price: 8500, available: 2800, total: 3600 },
      'Club Level': { price: 6500, available: 4200, total: 5200 },
      'Upper Level': { price: 3500, available: 5208, total: 9000 }
    }
  },
  {
    id: 'event5',
    eventName: 'French Open 2025 - Mens Singles Final',
    sportType: 'Tennis',
    teams: 'Rafael Nadal vs Novak Djokovic',
    stadium: 'Court Philippe-Chatrier',
    location: 'Paris, France',
    capacity: 15225,
    address: '2 Avenue Gordon Bennett, 75016 Paris, France',
    facilities: ['Roland Garros Museum', 'Boutique', 'Restaurants', 'VIP Areas'],
    date: new Date('2025-06-08T15:00:00'),
    price: 9500,
    totalSeats: 15225,
    availableSeats: 8900,
    bookedSeats: 6325,
    description: 'Clay court legends clash! Nadal and Djokovic meet in another epic Roland Garros final on the legendary Philippe-Chatrier court.',
    status: 'active',
    weather: 'Sunny, 24°C',
    lastUpdated: new Date(),
    seatingLayout: {
      'Presidential Box': { price: 35000, available: 8, total: 20 },
      'Central Box': { price: 18000, available: 120, total: 200 },
      'Premium': { price: 12000, available: 800, total: 1200 },
      'Category 1': { price: 9500, available: 2400, total: 3500 },
      'Category 2': { price: 6500, available: 3200, total: 4800 },
      'Category 3': { price: 3500, available: 2372, total: 5505 }
    }
  }
];

export const sampleUsers = [
  {
    id: 'admin1',
    name: 'Admin User',
    email: 'admin@demo.com',
    role: 'admin',
    phone: '+1234567890'
  },
  {
    id: 'user1',
    name: 'John Doe',
    email: 'user@demo.com',
    role: 'user',
    phone: '+1234567891'
  }
];

export const sampleBookings = [
  {
    id: 'booking1',
    userId: 'user1',
    eventId: 'event1',
    eventName: 'IPL 2024 Final - Mumbai Indians vs Chennai Super Kings',
    seats: ['A15', 'A16'],
    totalPrice: 5000,
    bookingDate: new Date('2024-03-15T10:30:00'),
    status: 'confirmed'
  },
  {
    id: 'booking2',
    userId: 'user1',
    eventId: 'event3',
    eventName: 'Pro Kabaddi League - Patna Pirates vs Bengaluru Bulls',
    seats: ['B10'],
    totalPrice: 800,
    bookingDate: new Date('2024-03-20T14:20:00'),
    status: 'confirmed'
  }
];