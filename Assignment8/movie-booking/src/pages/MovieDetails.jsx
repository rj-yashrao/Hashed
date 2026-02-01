
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies } from '../data/movies';
import { ArrowLeft } from 'lucide-react'; 

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) return <div className="text-white text-center mt-20">Movie not found</div>;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-6">
      <div className="max-w-4xl w-full bg-gray-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        
        <div className="md:w-1/2">
          <img src={movie.image} alt={movie.title} className="w-full h-full object-cover" />
        </div>


        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <button onClick={() => navigate(-1)} className="flex items-center text-gray-400 hover:text-white mb-6">
            <ArrowLeft size={20} className="mr-2" /> Back
          </button>
          
          <h1 className="text-4xl font-bold mb-2 text-yellow-500">{movie.title}</h1>
          <span className="inline-block bg-gray-700 text-xs px-3 py-1 rounded-full w-fit mb-6">{movie.genre}</span>
          
          <p className="text-gray-300 mb-8 leading-relaxed">{movie.description}</p>
          
          <button 
            onClick={() => navigate(`/book/${movie.id}`)}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg text-lg transition shadow-lg shadow-red-900/50"
          >
            Book Seat
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;