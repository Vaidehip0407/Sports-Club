import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state?.bookingData;

  useEffect(() => {
    if (!bookingData) {
      toast.error('No booking data found');
      navigate('/events');
    }
  }, [bookingData, navigate]);

  const downloadTicket = () => {
    // Create a simple ticket download
    const ticketContent = `
SPORTS TICKET BOOKING CONFIRMATION
================================

Booking ID: ${bookingData.bookingId}
Transaction ID: ${bookingData.transactionId}

Event: ${bookingData.eventName}
Stadium: ${bookingData.stadium}
Date: ${new Date(bookingData.eventDate).toLocaleDateString()}
Time: ${new Date(bookingData.eventDate).toLocaleTimeString()}

Seats: ${bookingData.seats.map(seat => seat.display).join(', ')}
Total Amount: ₹${bookingData.totalPrice.toLocaleString()}

Payment Status: ${bookingData.paymentStatus}
Booking Date: ${new Date(bookingData.paymentDate).toLocaleDateString()}

Thank you for booking with SportsTix!
    `;

    const blob = new Blob([ticketContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SportsTix_${bookingData.bookingId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!bookingData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-gray-600">Your tickets have been successfully booked</p>
        </div>

        {/* Booking Details Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="border-b pb-4 mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Booking Details</h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Booking ID</label>
                <p className="text-lg font-semibold text-gray-900">{bookingData.bookingId}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Transaction ID</label>
                <p className="text-lg font-semibold text-gray-900">{bookingData.transactionId}</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-500">Event</label>
              <p className="text-lg font-semibold text-gray-900">{bookingData.eventName}</p>
              <p className="text-gray-600">{bookingData.stadium}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Date</label>
                <p className="text-lg font-semibold text-gray-900">
                  {new Date(bookingData.eventDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Time</label>
                <p className="text-lg font-semibold text-gray-900">
                  {new Date(bookingData.eventDate).toLocaleTimeString()}
                </p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-500">Selected Seats</label>
              <div className="flex flex-wrap gap-2 mt-2">
                {bookingData.seats.map(seat => (
                  <span key={seat.id} className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium">
                    {seat.display}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-lg font-medium text-gray-900">Total Amount Paid</span>
                <span className="text-2xl font-bold text-emerald-600">₹{bookingData.totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-sm text-gray-500">Payment Method</span>
                <span className="text-sm font-medium text-gray-900 capitalize">{bookingData.paymentMethod}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={downloadTicket}
            className="w-full bg-emerald-600 text-white py-4 px-6 rounded-xl font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Ticket
          </button>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/my-bookings')}
              className="bg-gray-600 text-white py-3 px-6 rounded-xl font-medium hover:bg-gray-700 transition-colors"
            >
              View My Bookings
            </button>
            <button
              onClick={() => navigate('/events')}
              className="border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              Book More Tickets
            </button>
          </div>
        </div>

        {/* Important Information */}
        <div className="mt-8 bg-blue-50 border border-blue-200 p-4 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">Important Information</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Please arrive at the venue at least 30 minutes before the event</li>
            <li>• Carry a valid ID proof along with your ticket</li>
            <li>• Screenshots of tickets are not valid for entry</li>
            <li>• Outside food and beverages are not allowed</li>
            <li>• For any queries, contact our support team</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;