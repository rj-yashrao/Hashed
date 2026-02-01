import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingProvider';

import MovieGallery from './pages/MovieGallery';
import MovieDetails from './pages/MovieDetails';
import BookingForm from './pages/BookingForm';
import Confirmation from './pages/Confirmation';

function App() {
  return (
    <BookingProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MovieGallery />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/book/:id" element={<BookingForm />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Routes>
      </Router>
    </BookingProvider>
  );
}

export default App;