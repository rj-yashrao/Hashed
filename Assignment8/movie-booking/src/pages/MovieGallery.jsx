import React from 'react';
import { Link } from 'react-router-dom';
import { movies } from '../data/movies';

const MovieGallery = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-yellow-500">Now Showing</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {movies.map((movie) => (
          <div key={movie.id} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
            <img src={movie.image} alt={movie.title} className="w-full h-64 object-cover opacity-80 hover:opacity-100" />
            <div className="p-4">
              <h3 className="text-lg font-semibold truncate">{movie.title}</h3>
              <p className="text-sm text-gray-400 mb-4">{movie.genre}</p>
              <Link 
                to={`/movie/${movie.id}`}
                className="block w-full text-center bg-yellow-600 hover:bg-yellow-500 text-white font-medium py-2 rounded-lg transition"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieGallery;