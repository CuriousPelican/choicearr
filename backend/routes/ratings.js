import express from 'express';
import {appDataSource} from '../datasource.js';
import Movie from '../entities/movie.js';
import User from '../entities/user.js';
import UserRating from '../entities/user_rating.js'

const router = express.Router();

router.post('/rate',
  (req, res) => {
    console.log('leaving review: ' + req.body);
    const ratingRepository = appDataSource.getRepository(UserRating);
    const newRating = ratingRepository.create({
      user_id: req.body.user_id,
      movie_id: req.body.movie_id,
      rating: req.body.rating,
    });
    if (newRating.rating < 0 || newRating.rating > 4) throw new ValueError("rating must be from 0 to 4");
    
    ratingRepository
      .save(newRating)
      .then( (savedRating) => 
        res.status(201).json({message: "Rating added successfully", id: savedRating.id})
      )
      .catch((error) => { 
        console.error(error); 
        res.status(500).json({message:"Something went wrong"})
      });
    
  }
);

export default router;

