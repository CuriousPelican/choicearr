import logo from './logo.svg';
import './Home.css';
import {useState, useEffect} from 'react';
import axios, {isCancel, AxiosError} from 'axios';
import useFetchMovies from './useFetchMovies'

function Home() {
  const [movieName, setMovieName] = useState(''); 

  const {movies, fetchMovies} = useFetchMovies();

  const titlesList = movies.map(
    (movie) => 
      <div key={movie.id} class="child">
        <a href={"https://www.themoviedb.org/movie/"+movie.id}>
          <img src={"https://image.tmdb.org/t/p/w500"+movie.poster_path} height="150" width="100"></img>
        </a>
        <h3>{movie.title}</h3>

      </div>
  );

  const filteredMovies = movies.filter(
    (movie) => movieName? movie.title.toLowerCase().includes(movieName.toLowerCase()) : true
  ).map(
    (movie) => 
      <div key={movie.id} class="child">
        <img src={"https://image.tmdb.org/t/p/w500"+movie.poster_path} alt="failed to load image" height="150" width="100"></img>
        <h3>{movie.title}</h3>

      </div>
    )
  

  return (
    <div className="App">
      <header className="App-header">
        <h1>
          Liste des films
        </h1>
      </header>

      <input 
        type="text" 
        value={movieName}
        onChange={event => setMovieName(event.target.value)}
      />

      <p>{movieName}</p>

      <div class="movies">{filteredMovies}</div>

    </div>
  );
}

export default Home;
