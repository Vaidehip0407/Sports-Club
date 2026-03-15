import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import { toast } from 'react-toastify';

const Navbar = () => {
  const { currentUser, userRole } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      toast.error('Error logging out');
    }
  };

  return (
    <nav className="bg-gradient-primary shadow-lg sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-white bg-opacity-20 p-2 rounded-xl">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">SportsTix</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-white hover:text-emerald-200 transition-colors font-medium">Home</Link>
            <Link to="/events" className="text-white hover:text-emerald-200 transition-colors font-medium">Events</Link>
            <Link to="/about" className="text-white hover:text-emerald-200 transition-colors font-medium">About</Link>
            <Link to="/contact" className="text-white hover:text-emerald-200 transition-colors font-medium">Contact</Link>
            
            {currentUser ? (
              <>
                {userRole === 'admin' ? (
                  <Link to="/admin" className="text-white hover:text-emerald-200 transition-colors font-medium">Admin Panel</Link>
                ) : (
                  <>
                    <Link to="/dashboard" className="text-white hover:text-emerald-200 transition-colors font-medium">Dashboard</Link>
                    <Link to="/my-bookings" className="text-white hover:text-emerald-200 transition-colors font-medium">My Bookings</Link>
                  </>
                )}
                <div className="flex items-center space-x-2">
                  <span className="text-emerald-200 text-sm">
                    {currentUser.email} ({userRole})
                  </span>
                  <button
                    onClick={handleLogout}
                    className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-lg transition-all duration-300 font-medium"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-white hover:text-emerald-200 transition-colors font-medium">Login</Link>
                <Link to="/register" className="bg-white text-emerald-600 px-6 py-2 rounded-lg hover:bg-emerald-50 transition-all duration-300 font-bold">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-blue-200 transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white bg-opacity-10 rounded-lg mt-2 backdrop-blur-sm">
              <Link to="/" className="block text-white hover:text-blue-200 py-2 transition-colors">Home</Link>
              <Link to="/events" className="block text-white hover:text-blue-200 py-2 transition-colors">Events</Link>
              <Link to="/about" className="block text-white hover:text-blue-200 py-2 transition-colors">About</Link>
              <Link to="/contact" className="block text-white hover:text-blue-200 py-2 transition-colors">Contact</Link>
              
              {currentUser ? (
                <>
                  {userRole === 'admin' ? (
                    <Link to="/admin" className="block text-white hover:text-blue-200 py-2 transition-colors">Admin Panel</Link>
                  ) : (
                    <>
                      <Link to="/dashboard" className="block text-white hover:text-blue-200 py-2 transition-colors">Dashboard</Link>
                      <Link to="/my-bookings" className="block text-white hover:text-blue-200 py-2 transition-colors">My Bookings</Link>
                    </>
                  )}
                  <div className="py-2">
                    <span className="block text-blue-200 text-sm mb-2">
                      {currentUser.email} ({userRole})
                    </span>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-lg transition-all duration-300"
                    >
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Link to="/login" className="block text-white hover:text-blue-200 py-2 transition-colors">Login</Link>
                  <Link to="/register" className="block bg-white text-primary px-4 py-2 rounded-lg mt-2 transition-colors font-bold">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;