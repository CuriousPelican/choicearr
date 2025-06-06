import express from 'express';
import {appDataSource} from '../datasource.js';
import Movie from '../entities/movie.js';
import User from '../entities/user.js';
import UserRating from '../entities/user_rating.js'

const router = express.Router();

router.post('/rate', async (req, res) => {
  try {
    const { user_id, movie_id, rating } = req.body;
    const ratingRepository = appDataSource.getRepository(UserRating);

    // Try to find an existing rating
    let userRating = await ratingRepository.findOne({
      where: {
        user_id: user_id,
        movie_id: movie_id
      }
    });

    if (userRating) {
      // Update existing rating
      userRating.rating = rating;
    } else {
      // Create new rating
      userRating = ratingRepository.create({
        user_id: user_id,
        movie_id: movie_id,
        rating: rating,
      });
    }

    const savedRating = await ratingRepository.save(userRating);

    res.status(userRating.id ? 200 : 201).json({
      message: userRating.id ? "Rating updated successfully" : "Rating created successfully",
      id: savedRating.id,
      rating: savedRating.rating
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
      error: error.message
    });
  }
});

router.get('/rate/:userId/:movieId', async (req, res) => {
  try {
    const { userId, movieId } = req.params;
    const ratingRepository = appDataSource.getRepository(UserRating);

    // Find the rating for the specific user and movie
    const userRating = await ratingRepository.findOne({
      where: {
        user_id: parseInt(userId),
        movie_id: parseInt(movieId)
      }
    });

    if (!userRating) {
      return res.status(200).json({
        message: "No rating found for this user and movie",
        rating: null
      });
    }

    res.status(200).json({
      message: "Rating retrieved successfully",
      rating: userRating.rating,
      id: userRating.id
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
      error: error.message
    });
  }
});

export default router;

