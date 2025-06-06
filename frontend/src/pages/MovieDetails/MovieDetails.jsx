import './MovieDetails.css';
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useFetchMovie from './useFetchMovie'
import axios from 'axios';

function handleChange(rating,movieId){
    axios
    .post("http://localhost:8000/ratings/rate",{
      user_id:1,
      movie_id:movieId,
      rating:rating,
    })
    .then(function(res){
      console.log(res,"La note a été mise à jour")
    })
    .catch(function(error){
      console.log("Erreur", error)
    })
}
function MovieDetails() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const movieId = useParams().movieId;
  const {movie} = useFetchMovie(movieId);
  console.log("Movie data:", movie);
  // const movie = movies[0];

  // if (loading) {
  //   return <div className="text-center py-8">Loading...</div>;
  // }

  // if (error) {
  //   return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  // }

  if (!movie) {
    return <div className="text-center py-8">No movie found</div>;
  }

  console.log(movie, movie.poster_path)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row">
        <div className="w-full md:w-1/3 mb-4 md:mb-0">
          <img
            src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
            alt={movie.title}
            className="w-full rounded-lg"
          />
        </div>
        <div className="w-full md:w-2/3 md:pl-8">
          <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
          <p className="text-gray-600 mb-4">{movie.overview}</p>
          <div className="mb-4">
            <span className="font-bold">Release Date:</span> {new Date(movie.release_date).toLocaleDateString()}
          </div>
          <div className="mb-4">
            <span className="font-bold">Rating:</span> {movie.vote_average}/10
          </div>
          
          <div class="slidecontainer">
          <input type="range" min="1" defaultValue="1" max="5" className="slider" id="myRange"
          onChange={()=>handleChange(document.getElementById("myRange").value,movieId)}/>
        </div>  
        </div>
      </div>
  
    </div>
    
  );
};

export default MovieDetails;

