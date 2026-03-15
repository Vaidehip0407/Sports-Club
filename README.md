# 🏟️ SportsTix - Modern Sports Venue Booking System

A comprehensive web application for booking sports venues and events online, built with React.js and Firebase.

## ✨ Features

### 🎯 User Features
- **Modern Sports-Themed Design** - Beautiful green theme inspired by sports fields
- **User Registration & Authentication** - Secure signup/login with Firebase Auth
- **Browse Sports Events** - View available Cricket, Football, Basketball, Tennis events
- **Interactive Seat Selection** - Visual seat map with real-time availability
- **Ticket Booking** - Secure online booking with confirmation
- **Booking History** - View past and upcoming bookings
- **User Profile Management** - Update personal information

### 👨‍💼 Admin Features
- **Admin Dashboard** - Overview of system statistics and metrics
- **Event Management** - Add, edit, and delete sports events
- **Booking Management** - Monitor and manage all ticket bookings
- **User Management** - View and manage registered users
- **Real-time Analytics** - Track revenue, bookings, and user activity

## 🛠️ Technology Stack

- **Frontend**: React.js, Tailwind CSS, React Router
- **Backend**: Firebase Firestore (NoSQL Database)
- **Authentication**: Firebase Authentication
- **Hosting**: Firebase Hosting / Vercel
- **Storage**: Firebase Storage
- **Notifications**: React Toastify

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd sports-ticket-booking
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password)
3. Create Firestore Database
4. Enable Storage
5. Get your Firebase configuration

### 4. Configure Firebase

Update `src/firebase/config.js` with your Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

### 5. Run the Application

```bash
npm start
```

The application will open at `http://localhost:3000`

### 6. Setup Demo Data

1. Click the "🚀 Setup Demo Data" button on the homepage
2. This will populate your Firebase database with sample events, users, and bookings

## 🎨 Design Features

- **Modern Green Theme** - Inspired by sports fields and nature
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Smooth Animations** - Hover effects, transitions, and micro-interactions
- **Professional UI** - Clean, modern interface with excellent UX
- **Sports Icons** - Beautiful sport-specific icons and gradients

## 📱 Demo Accounts

**Admin Account:**
- Email: admin@demo.com
- Password: admin123
- Role: admin

**User Account:**
- Email: user@demo.com  
- Password: user123
- Role: user

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.js
│   ├── Footer.js
│   ├── EventCard.js
│   ├── ProtectedRoute.js
│   ├── AdminRoute.js
│   └── SetupButton.js
├── context/            # React Context providers
│   └── AuthContext.js
├── firebase/           # Firebase configuration
│   └── config.js
├── pages/              # Page components
│   ├── HomePage.js
│   ├── EventsPage.js
│   ├── EventDetailsPage.js
│   ├── LoginPage.js
│   ├── RegisterPage.js
│   ├── ContactPage.js
│   ├── AboutPage.js
│   ├── SeatSelection.js
│   ├── user/           # User dashboard pages
│   └── admin/          # Admin panel pages
├── utils/              # Utility functions
│   ├── sampleData.js
│   └── setupSampleData.js
├── App.js              # Main app component
└── index.js            # Entry point
```

## 🎯 Key Features Implementation

### Modern Sports Theme
- Green color palette inspired by sports fields
- Sports-specific icons and gradients
- Smooth animations and hover effects
- Professional typography and spacing

### Authentication System
- Firebase Authentication for secure user management
- Role-based access control (User/Admin)
- Protected routes for authenticated users

### Event Management
- CRUD operations for sports events
- Real-time event data synchronization
- Sports category filtering

### Booking System
- Interactive seat selection
- Real-time seat availability
- Booking confirmation and history

## 🔧 Available Scripts

- `npm start` - Run development server
- `npm build` - Build for production
- `npm test` - Run tests

## 🚀 Deployment

### Firebase Hosting
```bash
npm run build
firebase deploy
```

### Vercel
```bash
npm run build
vercel --prod
```

## 🎨 Color Palette

- **Primary Green**: #22c55e
- **Secondary Green**: #16a34a
- **Accent Green**: #059669
- **Sports Green**: #1a5f3f
- **Field Green**: #2d5a3d
- **Dark**: #0f172a
- **Light**: #f8fafc

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation

## 🔮 Future Enhancements

- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] QR code ticket verification
- [ ] Mobile application (React Native)
- [ ] Email notifications
- [ ] Advanced seat categories and pricing
- [ ] Event recommendations
- [ ] Multi-language support
- [ ] Dark mode theme

---

**Built with ❤️ for sports enthusiasts**