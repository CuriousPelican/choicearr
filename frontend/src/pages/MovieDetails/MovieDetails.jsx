import './MovieDetails.css';
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import useFetchMovie from './useFetchMovie';
import axios from 'axios';

function handleChange(rating, movieId) {
  axios
    .post("http://localhost:8000/ratings/rate", {
      user_id: 1,
      movie_id: movieId,
      rating: rating,
    })
    .then((res) => {
      console.log(res, "La note a été mise à jour");
    })
    .catch((error) => {
      console.log("Erreur", error);
    });
}

function MovieDetails() {
  const [sliderValue, setSliderValue] = useState(0);
  const { movieId } = useParams();
  const { movie } = useFetchMovie(movieId);
  const [hover, setHover] = useState(null);

  if (!movie) {
    return <div className="text-center py-8 text-white">No movie found</div>;
  }

  const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;
  const posterUrl = `https://image.tmdb.org/t/p/w500/${movie.poster_path}`;
  const keywords = movie.keyword_ids ? Object.values(movie.keyword_ids) : [];

  return (
    <div className="relative min-h-screen text-white">
      {/* Blurred zoomed background */}
      <div
        className="fixed inset-0 bg-cover bg-center filter blur-md brightness-50 scale-110 -z-10"
        style={{ backgroundImage: `url(${backdropUrl})` }}
      />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 flex flex-col lg:flex-row gap-12">
        {/* Poster */}
        <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-96 rounded-3xl shadow-xl overflow-hidden mx-auto lg:mx-0">
          <img
            src={posterUrl}
            alt={movie.title}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col justify-start text-gray-300 w-full lg:max-w-3xl">
          <h1 className="text-5xl sm:text-6xl lg:text-5xl font-extrabold text-white mb-6">
            {movie.title}
          </h1>

          <div className="text-xl sm:text-2xl font-medium mb-2">
            <strong>Release:</strong> {new Date(movie.release_date).toLocaleDateString()}
          </div>

          <div className="text-xl sm:text-2xl font-medium mb-6">
            <strong>Rating:</strong> {movie.vote_average.toFixed(1)}/10
          </div>

          <p className="text-lg sm:text-xl leading-relaxed font-medium mb-8">
            {movie.overview}
          </p>

          <div className="mb-4 text-lg font-semibold">
            <strong className="text-white">Director:</strong> {movie.director}
          </div>

          {keywords.length > 0 && (
            <div className="mb-8 text-lg font-semibold">
              <strong className="text-white">Keywords:</strong>{' '}
              <span className="text-gray-300">{keywords.join(', ')}</span>
            </div>
          )}

          {/* Star Rating */}
          <div>
            <label className="block mb-3 font-bold text-white text-2xl">Rate this movie:</label>
            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => {
                    setSliderValue(star);
                    handleChange(star, movieId);
                  }}
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(null)}
                  className="text-4xl sm:text-5xl leading-none focus:outline-none bg-transparent border-none p-0 m-0"
                  style={{ appearance: 'none' }}
                >
                  <span className={(hover ?? sliderValue) >= star ? 'text-yellow-400' : 'text-gray-700'}>
                    ★
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
