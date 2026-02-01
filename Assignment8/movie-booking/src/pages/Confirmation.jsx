import React from 'react';
import { useBooking } from '../context/BookingContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const Confirmation = () => {
  const { bookingData } = useBooking();
  const navigate = useNavigate();

  if (!bookingData) return <div className="text-white text-center mt-10">No booking found.</div>;

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl text-center max-w-lg w-full border-t-4 border-green-500">
        <div className="flex justify-center mb-4 text-green-500">
          <CheckCircle size={64} />
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-2">Booking Successful!</h1>
        <p className="text-gray-400 mb-6">Your ticket has been confirmed.</p>
        
        <div className="bg-gray-700 p-6 rounded-lg text-left space-y-3 mb-8">
          <div className="flex justify-between">
            <span className="text-gray-400">Booking ID:</span>
            <span className="text-yellow-400 font-mono font-bold text-lg">{bookingData.bookingId}</span>
          </div>
          <hr className="border-gray-600"/>
          <div className="flex justify-between">
            <span className="text-gray-400">Movie:</span>
            <span className="text-white font-medium">{bookingData.movieTitle}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Name:</span>
            <span className="text-white">{bookingData.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Email:</span>
            <span className="text-white">{bookingData.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Mobile:</span>
            <span className="text-white">{bookingData.mobile}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Seat:</span>
            <span className="text-yellow-400 font-bold">{bookingData.seat}</span>
        </div>
        </div>
        

        <button 
          onClick={() => navigate('/')} 
          className="bg-gray-600 hover:bg-gray-500 text-white py-2 px-6 rounded-full transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default Confirmation;