import './Home.css';
import {useState, useEffect} from 'react';
import axios, {isCancel, AxiosError} from 'axios';
import useFetchMovies from './useFetchMovies';
import useFetchRelevance from './useFetchRelevance.js';
import Movies from '../../components/Movies/movies';

function getCookie(name) {
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    const [key, value] = cookie.trim().split('=');
    if (key === name) return value ? parseInt(decodeURIComponent(value), 10) : 0;
  }
  return 0;
}
const userId = getCookie('userId');
console.log(userId);

function Home() {
  const [movieQuantity,setMovieQuantity]=useState(20)
  const [movieName, setMovieName] = useState(''); 
  const [showAdultContent, setShowAdultContent] = useState(false);
  const [sortingMethod, setSortingMethod] = useState('most_popular');
  const {movies, fetchMovies} = useFetchMovies(movieQuantity);
  const {relevanceList, fetchRelevance} = useFetchRelevance(userId);

  function changeMovieQuantity(){
    setMovieQuantity(prev=>prev+20)
  }
  function getSortingFunction(sortingMethod){
    //returns a function from a string, basically a big switch statement
    
    switch(sortingMethod){
      case 'most_relevant':
        return function (movie1, movie2) {
          if(relevanceList){
            // console.log(`relevanceList: ${relevanceList}, ${relevanceList.length}`);
            const movie1_relevance = relevanceList.filter((entry) => entry.movie_id == movie1.id);
            const movie2_relevance = relevanceList.filter((entry) => entry.movie_id == movie2.id);


            const relevance1 = movie1_relevance? movie1_relevance[0].relevance : 0;
            const relevance2 = movie2_relevance? movie2_relevance[0].relevance : 0;

            // console.log(`relevance1 : ${relevance1}`);
            // console.log(`relevance2 : ${relevance2}`);

            console.log(`on renvoie le score ${relevance2 - relevance1}`);

            return (relevance2 - relevance1);
          }
          //else return movie2.popularity - movie1.popularity;
        };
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

  const filteredMovies = movies.filter(
    (movie) => movieName? movie.title.toLowerCase().includes(movieName.toLowerCase()) : true
  )
  .filter((movie) => showAdultContent? true : !(movie.adult))
  .sort(getSortingFunction(sortingMethod))
  .slice(0,movieQuantity)




  return (
    <div className="App">
      <div className="top-right-buttons">
        <a href="/login" className="nav-button">Login</a>
        <a href="/register" className="nav-button">Register</a>
      </div>

      <div className='background'>
        <h1 className='titleHome'>Welcome to Choicearr</h1>

        <div className='searchbar'>
          <input
            type="text"
            value={movieName}
            onChange={event => setMovieName(event.target.value)}
            placeholder="Rechercher un film..."
            className='search'
          />

          <label htmlFor="sorting" className='tri'>Tri par:</label>

          <label htmlFor="adult_filter" className='adult-filter'>Afficher le contenu adulte</label>

          <select onChange={(event) => setSortingMethod(event.target.value)} className='filtre'>
            <option value='most_popular'>Popularité</option>
            <option value='most_relevant'>Pertinence</option>
            <option value='most_recent'>Date de sortie</option>
            <option value='most_reviewed'>Nombre d'avis</option>
            <option value='most_liked'>Note moyenne</option>
          </select>

          <input type="checkbox" onChange={() => setShowAdultContent(!showAdultContent)} />
        </div>
      </div>

      <div className="movies">
        {filteredMovies.map((movie) => <Movies movies={movie} />)}
      </div>

      <button className='buttonStyle' onClick={changeMovieQuantity}>
        Voir plus
      </button>
    </div>
  );
}

export default Home;
