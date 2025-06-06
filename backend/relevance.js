import User from './entities/user.js';
import Movie from './entities/movie.js';
import UserRating from './entities/user_rating.js';
import UserRelevance from './entities/user_relevance.js';
import {appDataSource} from './datasource.js';

function similarity(movie1, movie2) {
  // the parameters that determine similarity are: genre, original language, director, keywords
  // we use cosine similarity for a certain vector 
  
  const genre_diff = movie1.genre_ids.filter(genre => movie2.genre_ids.includes(genre)).length;
  const director_weight = movie1.director == movie2.director ? 1 : 0;
  const language_weight = movie1.original_language == movie2.original_language ? 1 : 0;
  // const keywords_diff = movie1.keyword_ids.filter(keyword => movie2.keyword_ids.includes(keyword)).length;


  // console.log(`movie1.id: ${movie1.id}, movie2.id: ${movie2.id}`);

  const dot_product = genre_diff + language_weight + director_weight;
  const norm1 = movie1.genre_ids.length +  2;
  const norm2 = movie2.genre_ids.length +  2;

  console.log(`dot_product : ${dot_product}, norm1: ${norm1}, norm2: ${norm2}`);

  return dot_product*dot_product / (norm1*norm2); 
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
        new_score = similarity(movie, referenceMovie[0]) * (ratings[i].rating - 3) * referenceMovie[0].popularity;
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
