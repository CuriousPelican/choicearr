import {useEffect, useState} from 'react';
import axios from 'axios';

const API_KEY = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxZjlmNjAwMzY4MzMzODNkNGIwYjNhNzJiODA3MzdjNCIsInN1YiI6IjY0NzA5YmE4YzVhZGE1MDBkZWU2ZTMxMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Em7Y9fSW94J91rbuKFjDWxmpWaQzTitxRKNdQ5Lh2Eo"


export function useFetchMovie(movieId){
  const [movie, setMovie] = useState(null);

  function fetchMovie(){
    axios
    .get(
      `${import.meta.env.VITE_BACKEND_URL}/movies/${movieId}`,
      {headers: {'accept': 'application/json', 'Authorization': 'Bearer ' + API_KEY}}
    )
    .then(
      (response) => {
        setMovie(response.data.movie);
      }
    )
    .catch(
      (error) => console.log(error)
    )
  }

  useEffect(fetchMovie, []);

  return {movie, fetchMovie};
}

export default useFetchMovie;

