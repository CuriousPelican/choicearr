import axios from "axios";
import { useEffect, useState } from "react";

export default function useUpdateBackend() {
    const [movies, setMovies] = useState([]);
    const nb_pages = 6-5;

    function fetchMovies() {
        let allMovies = [];

        for (let page_index = 1; page_index <= nb_pages; page_index++) {
            axios.get('https://api.themoviedb.org/3/movie/popular', {
                headers: {
                    accept: 'application/json',
                    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxZjlmNjAwMzY4MzMzODNkNGIwYjNhNzJiODA3MzdjNCIsInN1YiI6IjY0NzA5YmE4YzVhZGE1MDBkZWU2ZTMxMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Em7Y9fSW94J91rbuKFjDWxmpWaQzTitxRKNdQ5Lh2Eo'
                },
                params: { language: 'en-US', page: page_index.toString() }
            })
            .then(async response => {
                const moviePromises = response.data.results.map(async (movie) => {
                    try {
                        const [creditsRes, keywordsRes] = await Promise.all([
                            axios.get(`https://api.themoviedb.org/3/movie/${movie.id}/credits`, {
                                headers: {
                                    accept: 'application/json',
                                    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxZjlmNjAwMzY4MzMzODNkNGIwYjNhNzJiODA3MzdjNCIsInN1YiI6IjY0NzA5YmE4YzVhZGE1MDBkZWU2ZTMxMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Em7Y9fSW94J91rbuKFjDWxmpWaQzTitxRKNdQ5Lh2Eo'
                                }
                            }),
                            axios.get(`https://api.themoviedb.org/3/movie/${movie.id}/keywords`, {
                                headers: {
                                    accept: 'application/json',
                                    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxZjlmNjAwMzY4MzMzODNkNGIwYjNhNzJiODA3MzdjNCIsInN1YiI6IjY0NzA5YmE4YzVhZGE1MDBkZWU2ZTMxMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Em7Y9fSW94J91rbuKFjDWxmpWaQzTitxRKNdQ5Lh2Eo'
                                }
                            })
                        ]);

                        const director = creditsRes.data.crew.find(person => person.job === "Director")?.name || "Unknown";
                        const keyword_ids = keywordsRes.data.keywords.reduce((acc, { id, name }) => {
                            acc[id] = name;
                            return acc;
                        }, {});

                        return { ...movie, director, keyword_ids };

                    } catch (err) {
                        console.error(`Error fetching data for movie ${movie.id}:`, err);
                        return movie; // Return the original movie if something fails
                    }
                });

                const updatedMovies = await Promise.all(moviePromises);
                allMovies = allMovies.concat(updatedMovies);
                setMovies(prev => [...prev, ...updatedMovies]);
            })
            .catch(err => {
                console.error(`Error fetching movies for page ${page_index}:`, err);
            });
        }
    }

    useEffect(() => {
        fetchMovies();
        console.log('test');
    }, []);

    return { movies, fetchMovies };
}