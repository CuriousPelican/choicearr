import logo from './logo.svg';
import './Home.css';
import {useState, useEffect} from 'react';
import axios, {isCancel, AxiosError} from 'axios';
import useFetchMovies from './useFetchMovies';



function Home() {
  const [movieQuantity,setMovieQuantity]=useState(20)
  const [movieName, setMovieName] = useState(''); 
  const [showAdultContent, setShowAdultContent] = useState(false);
  const [sortingMethod, setSortingMethod] = useState('most_relevant');
  const {movies, fetchMovies} = useFetchMovies(movieQuantity);

  function changeMovieQuantity(){
    setMovieQuantity(prev=>prev+20)
  }
  function getSortingFunction(sortingMethod){
    //returns a function from a string, basically a big switch statement
    
    switch(sortingMethod){
      case 'most_relevant':
        return (movie1, movie2) => 0; //TODO: implement user-specific relevance
        break;
      case 'most_recent':
        return (movie1, movie2) => movie2.release_date - movie1.release_date;
        break;
      case 'most_popular':
        return (movie1, movie2) => movie2.popularity - movie1.popularity;
        break;
      case 'most_reviewed':
        return (movie1, movie2) => movie2.vote_count - movie1.vote_count;
        break;
      case 'most_liked':
        return (movie1, movie2) => movie2.vote_average - movie1.vote_average;
        break;
    }
    return (movie1, movie2) => 0;
  }

  const titlesList = movies.map(
    (movie) => 
      <div key={movie.id} className="child">
        <a href={"https://www.themoviedb.org/movie/"+movie.id}>
        </a>
        <h3>{movie.title}</h3>

      </div>
  );

  const filteredMovies = movies.filter(
    (movie) => movieName? movie.title.toLowerCase().includes(movieName.toLowerCase()) : true
  )
  .filter((movie) => showAdultContent? true : !(movie.adult))
  .sort(getSortingFunction(sortingMethod))
  .map(
    (movie) => 
      <div key={movie.id} className="child">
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
        placeholder="Rechercher un film..."
      />

      <label htmlFor="sorting">Trier par:</label>
      <select onChange={(event) => setSortingMethod(event.target.value)}>
        <option value='most_relevant'>Pertinence</option>
        <option value='most_recent'>Date de sortie</option>
        <option value='most_popular'>Popularité</option>
        <option value='most_reviewed'>Nombre d'avis</option>
        <option value='most_liked'>Note moyenne</option>

      </select>

      <label htmlFor="adult_filter">Afficher le contenu adulte</label>
      <input type="checkbox" onChange={() => setShowAdultContent(!showAdultContent)}/>



      <p>{movieName}</p>
      <p>showAdultContent is set to {showAdultContent?'true':'false'}</p>
      <p>sortingMethod is set to {sortingMethod}</p>
      <div className="movies">{filteredMovies}</div>
      <button onClick={()=>{changeMovieQuantity();
      }}>Voir plus</button>
    </div>
  );
}

export default Home;
