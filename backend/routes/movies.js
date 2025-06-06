import express from 'express';
import {appDataSource} from '../datasource.js';
import Movie from '../entities/movie.js';

const router = express.Router();

router.get('/', function (req, res){
    appDataSource
    .getRepository(Movie)
    .find({})
    .then(function (movies) {
      res.json({ movies: movies });
    });
  }
);

router.get('/:movieId',
  function(req, res){
    appDataSource
    .getRepository(Movie)
    .find({where: {id: req.params.movieId}})
    .then((movie) => movie[0]? res.json({movie : movie[0]}).status(200) : res.status(404).json({message:'404'}))
    .catch(() => res.json({message: 'Something went wrong'}).status(500));
  }
);

router.post('/new', function (req, res){
    console.log(req.body);
    const movieRepository = appDataSource.getRepository(Movie);
    const newMovie = movieRepository.create({
            title:req.body.title,
            adult:req.body.adult,
            backdrop_path:req.body.backdrop_path,
            genre_ids:req.body.genre_ids,
            id:req.body.id,
            original_language:req.body.original_language,
            original_title:req.body.original_title,
            overview:req.body.overview,
            popularity:req.body.popularity,
            poster_path:req.body.poster_path,
            release_date:req.body.release_date,
            vote_average:req.body.vote_average,
            vote_count:req.body.vote_count,
            keyword_ids:req.body.keyword_ids,
            director:req.body.director,
    });

    movieRepository
      .save(newMovie)
      .then(function (savedMovie) {
        res.status(201).json({
          message: 'Movie successfully created',
          id: savedMovie.id,
        });
      })
      .catch(function (error) {
        console.error(error);
        if (error.code === '23505') {
          res.status(400).json({
            message: `Movie with id "${newUser.id}" already exists`,
          });
        } else {
          console.log(error)
          res.status(500).json({ message: 'Error while creating the movie' });
        }
      });

    }
);

router.delete('/:movieId', function (req, res) {
  appDataSource
    .getRepository(Movie)
    .delete({ id: req.params.movieId })
    .then(function () {
      res.status(204).json({ message: 'Movie successfully deleted' });
    })
    .catch(function () {
      res.status(500).json({ message: 'Error while deleting the movie' });
    });
});

export default router;
