import {useEffect, useState} from 'react';
import axios from 'axios';




export function useFetchMovies(moviesQuantity){
 
  const [movies, setMovies] = useState([]);

  function fetchMovies(){
    axios
    .get(
      `${import.meta.env.VITE_BACKEND_URL}/movies`,
    )
    .then(
      (response) => {
        console.log(response.data.movies,"réponse après requête au backend");
        
        setMovies(response.data.movies.slice(0,moviesQuantity));
      }
    )
    .catch(
      (error) => console.log(error)
    )
  }

  useEffect(fetchMovies,[moviesQuantity]);
  
  return {movies, fetchMovies};
}

export default useFetchMovies;

