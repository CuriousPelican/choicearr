import './Home.css';
import {useState, useEffect} from 'react';
import useFetchMovies from './useFetchMovies'

function Home() {
  const [movieName, setMovieName] = useState('');

  const {movies, fetchMovies} = useFetchMovies();

  const titlesList = movies.map(
    (movie) =>
      <div key={movie.id} class="child">
        <a href={"https://www.themoviedb.org/movie/"+movie.id}>
        </a>
        <h3>{movie.title}</h3>

      </div>
  );

  const filteredMovies = movies.filter(
    (movie) => movieName? movie.title.toLowerCase().includes(movieName.toLowerCase()) : true
  ).map(
    (movie) =>
      <div key={movie.id} class="child">
        <a href={`/details/${movie.id}`}>
          <h3>{movie.title}</h3>
        </a>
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
