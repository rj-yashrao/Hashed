import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext'; 
import { movies } from '../data/movies';

const BookingForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setBookingData } = useBooking();
  const movie = movies.find((m) => m.id === parseInt(id));

  const [formData, setFormData] = useState({ name: '', email: '', mobile: '' });
  const [errors, setErrors] = useState({});

  const [selectedSeat, setSelectedSeat] = useState(null); 

  const validate = () => {
    let tempErrors = {};
    if (!formData.name) tempErrors.name = "Name is required";
    if (!formData.email.includes('@')) tempErrors.email = "Invalid email";
    if (formData.mobile.length < 10) tempErrors.mobile = "Invalid mobile number";
    
    if (!selectedSeat) tempErrors.seat = "Please select a seat"; 

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const bookingId = `#BK-${Math.random().toString(36).substr(2, 4).toUpperCase()}${Math.floor(Math.random() * 99)}`;
      setBookingData({ 
        ...formData, 
        bookingId, 
        movieTitle: movie.title, 
        seat: selectedSeat 
      });
      
      navigate('/confirmation');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Book Tickets</h2>
        <p className="text-yellow-500 text-center mb-6 text-sm">For: {movie?.title}</p>


        <div className="mb-6">
            <label className="block text-gray-400 text-sm mb-2 text-center">Select a Seat</label>
            <div className="grid grid-cols-6 gap-2 bg-gray-900 p-4 rounded-lg border border-gray-700 justify-items-center">
                {Array.from({ length: 24 }).map((_, i) => {
                const seatId = `A${i + 1}`;
                const isSelected = selectedSeat === seatId;
                return (
                    <button
                    key={seatId}
                    type="button" // Important: prevents form submission
                    onClick={() => setSelectedSeat(seatId)}
                    className={`w-8 h-8 rounded-t-lg text-xs font-bold transition-all ${
                        isSelected 
                        ? 'bg-yellow-500 text-black scale-110 shadow-[0_0_10px_#eab308]' 
                        : 'bg-gray-600 text-gray-300 hover:bg-gray-500'
                    }`}
                    >
                    {seatId}
                    </button>
                );
                })}
            </div>
            {/* Screen Visual */}
            <div className="w-full h-1 bg-gray-500 mt-2 rounded shadow-[0_0_20px_rgba(255,255,255,0.2)]"></div>
            <p className="text-center text-xs text-gray-500 mt-1">SCREEN</p>
            {/* Error message for seat */}
            {errors.seat && <p className="text-red-500 text-xs mt-2 text-center">{errors.seat}</p>}
        </div>
        {/* --- END NEW CODE --- */}

        <div className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-1">Full Name</label>
            <input 
              type="text" 
              className="w-full bg-gray-700 text-white rounded p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">Email</label>
            <input 
              type="email" 
              className="w-full bg-gray-700 text-white rounded p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">Mobile</label>
            <input 
              type="number" 
              className="w-full bg-gray-700 text-white rounded p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              onChange={(e) => setFormData({...formData, mobile: e.target.value})}
            />
            {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
          </div>

          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded mt-4 transition">
            Confirm Booking
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;