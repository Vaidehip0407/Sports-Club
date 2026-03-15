import { collection, addDoc, doc, setDoc } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../firebase/config';
import { sampleEvents, sampleUsers, sampleBookings } from './sampleData';

export const setupSampleData = async () => {
  try {
    console.log('Setting up sample data...');

    // First, create demo users with authentication
    const demoUsers = [
      {
        email: 'admin@demo.com',
        password: 'admin123',
        userData: {
          name: 'Admin User',
          email: 'admin@demo.com',
          phone: '+1234567890',
          role: 'admin',
          createdAt: new Date()
        }
      },
      {
        email: 'user@demo.com',
        password: 'user123',
        userData: {
          name: 'Demo User',
          email: 'user@demo.com',
          phone: '+1234567891',
          role: 'user',
          createdAt: new Date()
        }
      }
    ];

    // Create authentication accounts and user documents
    for (const user of demoUsers) {
      try {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          user.email,
          user.password
        );
        
        // Save user data to Firestore with explicit role
        await setDoc(doc(db, 'users', userCredential.user.uid), user.userData);
        console.log(`Created user: ${user.email} with role: ${user.userData.role}`);
      } catch (error) {
        if (error.code === 'auth/email-already-in-use') {
          console.log(`User ${user.email} already exists, skipping...`);
          
          // Try to update the user document in case role is missing
          try {
            // Sign in temporarily to get the user ID
            const { signInWithEmailAndPassword } = await import('firebase/auth');
            const userCredential = await signInWithEmailAndPassword(auth, user.email, user.password);
            await setDoc(doc(db, 'users', userCredential.user.uid), user.userData, { merge: true });
            console.log(`Updated user role for: ${user.email}`);
          } catch (updateError) {
            console.log(`Could not update user role for: ${user.email}`);
          }
        } else {
          console.error(`Error creating user ${user.email}:`, error);
        }
      }
    }

    // Add sample events
    for (const event of sampleEvents) {
      try {
        await setDoc(doc(db, 'events', event.id), {
          ...event,
          createdAt: new Date()
        });
        console.log(`Added event: ${event.eventName}`);
      } catch (error) {
        console.error(`Error adding event ${event.eventName}:`, error);
      }
    }

    // Add sample bookings
    for (const booking of sampleBookings) {
      try {
        await setDoc(doc(db, 'bookings', booking.id), {
          ...booking,
          createdAt: new Date()
        });
        console.log(`Added booking: ${booking.id}`);
      } catch (error) {
        console.error(`Error adding booking ${booking.id}:`, error);
      }
    }

    console.log('Sample data setup completed!');
    return true;
  } catch (error) {
    console.error('Error setting up sample data:', error);
    return false;
  }
};