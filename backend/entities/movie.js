import typeorm from 'typeorm';

const Movie = new typeorm.EntitySchema({
  name: 'Movie',
  columns: {
    id: {
      primary: true,
      type: Number,
      generated: true,
    },
    title: {
      type: String,
    },
    release_date: { 
      type: Date,
    },
    overview: {
      type: String,
      nullable: true,
    },
    adult: {
      type: Boolean,
      default: true,
    },
    backdrop_path: {
      type: String,
      nullable: true,
    },
    poster_path: {
      type: String,
      nullable: true,
    },
    original_language: {
      type: String,
      default: "en",
    },
    genre_ids: {
      type: Number,
      array: true,
      nullable: true,
    },
    popularity: {
      type: Number,
    },
    vote_average: {
      type: Number,
      nullable: true,
    },
    vote_count: {
      type: Number,
      default: 0,
    },

  },
  
});

export default Movie;
