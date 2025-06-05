import User from './entities/user.js';
import Movie from './entities/movie.js';
import UserRating from './entities/user_rating.js';
import UserRelevance from './entities/user_relevance.js';
import {appDataSource} from './datasource.js';

function similarity(movie1, movie2) {
  // the parameters that determine similarity are: genre, original language, director, keywords
  // we use cosine similarity for a certain vector 
  
  
  console.log(`movie1.id: ${movie1.id}, movie2.id: ${movie2.id}`);

  return movie1.id==movie2.id? 1 : 0;
}

export async function relevance(movie, ratings){
  // the chosen metric is the sum of similarity_with_movie * movie_rating * popularity for every rated movie

  let score = 0;
  const promises = [];

  for(let i=0; i<ratings.length; i++){
    let new_score = 0;
    const referenceMovieGetter = appDataSource
      .getRepository(Movie)
      .find({where: {id: ratings[i].movie_id}})
      .then((referenceMovie) => {
        new_score = similarity(movie, referenceMovie[0]) * ratings[i].rating * referenceMovie[0].popularity;
        // console.log(`dans le datasource, new_score vaut ${new_score}`);
        score += new_score;
      });
    promises.push(referenceMovieGetter);
  }
  await Promise.all(promises);
  //console.log(`score final: ${score}`);
  return score;
}

export default relevance;
