import axios from "axios"
import { useEffect, useState } from "react";

export default function getFilms(){
    const [movies,setMovies]= useState([])
    const nb_film= 5
    function get(){
        for (let index=1 ; index<nb_film ;index++){
        axios
            .get('https://api.themoviedb.org/3/movie/popular',
                {headers: {
                    accept: 'application/json',
                    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxZjlmNjAwMzY4MzMzODNkNGIwYjNhNzJiODA3MzdjNCIsInN1YiI6IjY0NzA5YmE4YzVhZGE1MDBkZWU2ZTMxMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Em7Y9fSW94J91rbuKFjDWxmpWaQzTitxRKNdQ5Lh2Eo'
                }
                ,params: {language: 'en-US', page: index.toString() }},
                
            )
            .then(res => {console.log("le résultat de la requête GET est ", res.data.results)
                          setMovies(prev=>prev.concat(res.data.results))})
            .catch(err => console.error(err));

        }}
    useEffect(get,[])
    return {movies,get}
    
}