import express from 'express';
import axios from 'axios';
import { appDataSource } from '../datasource.js';
import Movie from '../entities/movie.js';
import pLimit from 'p-limit';


const router = express.Router();
const TMDB_HEADERS = {
  accept: 'application/json',
  Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxZjlmNjAwMzY4MzMzODNkNGIwYjNhNzJiODA3MzdjNCIsInN1YiI6IjY0NzA5YmE4YzVhZGE1MDBkZWU2ZTMxMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Em7Y9fSW94J91rbuKFjDWxmpWaQzTitxRKNdQ5Lh2Eo' // Replace with your actual token
};

const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function updateMovies(req, res) {

  await appDataSource.getRepository(Movie).clear();

  const nb_pages = 50;
  const allMovies = [];

  const limit = pLimit(5); // Limit concurrent movie detail fetches

  for (let page_index = 1; page_index <= nb_pages; page_index++) {
    try {
      const response = await axios.get('https://api.themoviedb.org/3/movie/popular', {
        headers: TMDB_HEADERS,
        params: { language: 'en-US', page: page_index.toString() }
      });

      const moviePromises = response.data.results.map(movie =>
        limit(async () => {
          try {
            const [creditsRes, keywordsRes] = await Promise.all([
              axios.get(`https://api.themoviedb.org/3/movie/${movie.id}/credits`, { headers: TMDB_HEADERS }),
              axios.get(`https://api.themoviedb.org/3/movie/${movie.id}/keywords`, { headers: TMDB_HEADERS })
            ]);

            const director = creditsRes.data.crew.find(person => person.job === "Director")?.name || "Unknown";
            const keyword_ids = keywordsRes.data.keywords.reduce((acc, { id, name }) => {
              acc[id] = name;
              return acc;
            }, {});

            const movieRepo = appDataSource.getRepository(Movie);
            const movieEntity = movieRepo.create({
              id: movie.id,
              title: movie.title,
              adult: movie.adult,
              backdrop_path: movie.backdrop_path,
              genre_ids: movie.genre_ids,
              original_language: movie.original_language,
              original_title: movie.original_title,
              overview: movie.overview,
              popularity: movie.popularity,
              poster_path: movie.poster_path,
              release_date: movie.release_date,
              vote_average: movie.vote_average,
              vote_count: movie.vote_count,
              keyword_ids,
              director
            });

            await movieRepo.save(movieEntity);
            return movieEntity;
          } catch (err) {
            console.error(`Error fetching info for movie ${movie.id}:`, err);
            return null;
          }
        })
      );

      const updatedMovies = await Promise.all(moviePromises);
      allMovies.push(...updatedMovies.filter(Boolean));
    } catch (err) {
      console.error(`Error fetching page ${page_index}:`, err);
    }

    // Add a short delay to avoid hitting 50 req/sec
    await delay(300); // 300ms between pages = ~3 pages per second
  }

  res.json({ success: true, count: allMovies.length });
}

router.post('/', updateMovies);

export default router;
