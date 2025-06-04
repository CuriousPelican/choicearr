import axios from "axios"
import { useEffect, useState } from "react";

export default function getFilms(){
    const [movies,setMovies]= useState([])
    function get(){
        const options = {
            method: 'GET',
            url: 'https://api.themoviedb.org/3/movie/popular',
            params: {language: 'en-US', page: '1'},
            headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxZjlmNjAwMzY4MzMzODNkNGIwYjNhNzJiODA3MzdjNCIsInN1YiI6IjY0NzA5YmE4YzVhZGE1MDBkZWU2ZTMxMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Em7Y9fSW94J91rbuKFjDWxmpWaQzTitxRKNdQ5Lh2Eo'
            }
        };
      
      axios
        .request(options)
        .then(res => {console.log(res.data)
            setMovies(res.data)
        })
        .catch(err => console.error(err));

    }
    useEffect(get,[])
    return movies
}