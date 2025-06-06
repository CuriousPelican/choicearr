import express from 'express';
import { appDataSource } from '../datasource.js';
import User from '../entities/user.js';
import Movie from '../entities/movie.js';
import UserRating from '../entities/user_rating.js';
import UserRelevance from '../entities/user_relevance.js';
import relevance from '../relevance.js';
import bcrypt from 'bcryptjs'
const salt= "$2a$10$CwTycUXWue0Thq9StjUM0u"

const router = express.Router();

router.get('/', function (req, res) {
  appDataSource
    .getRepository(User)
    .find({})
    .then(function (users) {
      res.json({ users: users });
    });
});

router.get('/login/:prenom', function (req, res) {
  appDataSource
    .getRepository(User)
    .find({where :{firstname: req.params.prenom}})
    .then(function (users) {
      res.json({ users: users });
    });
});
router.get(
  '/recommend/:userId',
  (req, res) => {    
    const relevanceRepository = appDataSource
      .getRepository(UserRelevance)

    let ratingsList = []; //required to avoid shenanigans with promises
    
    const ratings = appDataSource
      .getRepository(UserRating)
      .find({user_id: req.params.userId})
      .then((rating) => ratingsList = rating);

    const movies = appDataSource.getRepository(Movie)
      .find({})
      .then(async (movies) => {
        relevanceRepository.delete({user_id: req.params.userId});
        for(let i=0;i<movies.length;i++){
          const newRelevance = relevanceRepository.create({
            user_id: req.params.userId,
            movie_id: movies[i].id,
            relevance: await relevance(movies[i], ratingsList),
          });
          console.log(relevance(movies[i], ratingsList));
          console.log(newRelevance);
          console.log(ratingsList);
          relevanceRepository
            .save(newRelevance);
        }
        res.json({movies: movies}).status(201);
      });
  }
);

router.get('/get_relevance/:userId',
  (req, res) => {
    appDataSource
    .getRepository(UserRelevance)
    .find({where: {user_id: req.params.userId}})
    .then((relevanceList) => {
          res.json({relevance : 
          relevanceList.map(
            (object) => {
              return {
                id: object.id,
                movie_id: object.movie_id, 
                user_id: object.user_id, 
                relevance: object.relevance,
              }
            }
          )})
          .status(200); 
      console.log(relevanceList);
    
    })
    .catch(() => res.json({message: 'Something went wrong'}).status(500));
  }
)

router.post('/new', function (req, res) {
  const userRepository = appDataSource.getRepository(User);
  const newUser = userRepository.create({
    email: req.body.email,
    firstname: req.body.firstname,
    lastname: req.body.lastname,
    hashedpassword: bcrypt.hashSync(req.body.hashedpassword,salt)
  });

  userRepository
    .save(newUser)
    .then(function (savedUser) {
      res.status(201).json({
        message: 'User successfully created',
        id: savedUser.id,
        redirect: '/login'
      });
    })
    .catch(function (error) {
      console.error(error);
      if (error.code === '23505') {
        res.status(400).json({
          message: `User with email "${newUser.email}" already exists`,
        });
      } else {
        console.log(req.body)
        res.status(500).json({ message: 'Error while creating the user' });
      }
    });
});

router.delete('/:userId', function (req, res) {
  appDataSource
    .getRepository(User)
    .delete({ id: req.params.userId })
    .then(function () {
      res.status(204).json({ message: 'User successfully deleted' });
    })
    .catch(function () {
      res.status(500).json({ message: 'Error while deleting the user' });
    });
});

export default router;
