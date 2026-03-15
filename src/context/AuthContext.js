import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user);
        // Get user role from Firestore with timeout
        try {
          const userDocRef = doc(db, 'users', user.uid);
          const userDoc = await Promise.race([
            getDoc(userDocRef),
            new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 5000))
          ]);
          
          if (userDoc.exists()) {
            const userData = userDoc.data();
            const role = userData.role || 'user';
            setUserRole(role);
            console.log(`User ${user.email} has role: ${role}`);
          } else {
            // If user document doesn't exist, create it with default role
            const defaultUserData = {
              name: user.displayName || 'User',
              email: user.email,
              role: 'user',
              createdAt: new Date()
            };
            await setDoc(doc(db, 'users', user.uid), defaultUserData);
            setUserRole('user');
            console.log(`Created default user document for: ${user.email}`);
          }
        } catch (error) {
          console.error('Error fetching user role:', error);
          setUserRole('user'); // Default to user role on error
        }
      } else {
        setCurrentUser(null);
        setUserRole(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userRole,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};