# Firebase Setup Instructions

Follow these steps to set up Firebase for your Sports Ticket Booking System:

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: `sports-tickets-demo`
4. Enable Google Analytics (optional)
5. Click "Create project"

## 2. Enable Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password** provider
3. Click "Save"

## 3. Create Firestore Database

1. Go to **Firestore Database**
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location close to your users
5. Click "Done"

## 4. Get Firebase Configuration

1. Go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click "Add app" > Web app icon
4. Enter app name: `SportsTix`
5. Copy the configuration object

## 5. Update Firebase Config

Replace the config in `src/firebase/config.js`:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key-here",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

## 6. Set Firestore Security Rules

Go to **Firestore Database** > **Rules** and replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      allow read: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Events are readable by all, writable by admins only
    match /events/{eventId} {
      allow read: if true;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Bookings are readable/writable by owner and admins
    match /bookings/{bookingId} {
      allow read, write: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
  }
}
```

## 7. Run the Application

1. Install dependencies: `npm install`
2. Start the development server: `npm start`
3. Click the "🚀 Setup Demo Data" button on the homepage
4. This will create demo users and events

## Demo Accounts

After setup, you can login with:

**Admin Account:**
- Email: admin@demo.com
- Password: admin123

**User Account:**
- Email: user@demo.com
- Password: user123

## Troubleshooting

### Common Issues:

1. **"Firebase config not found"**
   - Make sure you've updated the config in `src/firebase/config.js`

2. **"Permission denied"**
   - Check Firestore security rules
   - Make sure authentication is enabled

3. **"Email already in use"**
   - Demo accounts already exist, just use the login credentials

4. **"Network error"**
   - Check your internet connection
   - Verify Firebase project is active

### Need Help?

- Check the browser console for detailed error messages
- Verify all Firebase services are enabled in the console
- Make sure your Firebase project has billing enabled (free tier is sufficient)

## Production Deployment

For production:

1. Update Firestore rules to be more restrictive
2. Enable Firebase Hosting
3. Run `npm run build`
4. Deploy with `firebase deploy`

That's it! Your Sports Ticket Booking System should now be fully functional with Firebase backend.