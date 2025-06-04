// https://image.tmdb.org/t/p/w500"+movie.poster_path

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const MovieDetails = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        // Replace this URL with your actual API endpoint
        const response = await axios.get(`https://api.example.com/movies/${movieId}`);
        setMovie(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [movieId]);

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  }

  if (!movie) {
    return <div className="text-center py-8">No movie found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
      >
        Back
      </button>
      <div className="flex flex-col md:flex-row">
        <div className="w-full md:w-1/3 mb-4 md:mb-0">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full rounded-lg"
          />
        </div>
        <div className="w-full md:w-2/3 md:pl-8">
          <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
          <p className="text-gray-600 mb-4">{movie.overview}</p>
          <div className="mb-4">
            <span className="font-bold">Genres:</span> {movie.genres.map(genre => genre.name).join(', ')}
          </div>
          <div className="mb-4">
            <span className="font-bold">Release Date:</span> {new Date(movie.release_date).toLocaleDateString()}
          </div>
          <div className="mb-4">
            <span className="font-bold">Rating:</span> {movie.vote_average}/10
          </div>
          <div className="mb-4">
            <span className="font-bold">Language:</span> {movie.original_language.toUpperCase()}
          </div>
          <div className="mb-4">
            <span className="font-bold">Cast:</span> {movie.cast ? movie.cast.join(', ') : 'N/A'}
          </div>
          <div className="mb-4">
            <span className="font-bold">Keywords:</span> {movie.keywords ? movie.keywords.join(', ') : 'N/A'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;

