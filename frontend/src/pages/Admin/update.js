import axios from "axios";
import getFilms from "./getfilms.js";

export function updateFilm(){
    const movies= getFilms()
    console.log(movies.results)
    movies.results.map(movie=>
        axios.post("/new",{
            title:movie.title,
            adult:movie.adult,
            backdrop_path:movie.backdrop_path,
            genre_ids:movie.genre_ids,
            id:movie.id,
            original_language:movie.original_language,
            original_title:movie.original_title,
            overview:movie.overview,
            popularity:movie.popularity,
            poster_path:movie.poster_path,
            release_date:movie.release_date,
            vote_average:movie.vote_average,
            vote_count:movie.vote_count,
        })
        .then(function(res){
            console.log(res)
        })
        .catch(function(error){
            console.log(error)
        })
    )
}