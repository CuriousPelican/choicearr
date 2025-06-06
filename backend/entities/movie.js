import typeorm from 'typeorm';

const Movie = new typeorm.EntitySchema({
  name: 'Movie',
  columns: {
    id: {
      primary: true,
      type: "int",
    },
    title: {
      type: "varchar",
    },
    release_date: {
      type: "date",
    },
    overview: {
      type: "text",
      nullable: true,
    },
    adult: {
      type: "boolean",
      default: true,
    },
    backdrop_path: {
      type: "varchar",
      nullable: true,
    },
    poster_path: {
      type: "varchar",
      nullable: true,
    },
    original_language: {
      type: "varchar",
      default: "en",
    },
    genre_ids: {
      type: "int",
      array: true,
      nullable: true,
    },
    popularity: {
      type: "float",
    },
    vote_average: {
      type: "float",
      nullable: true,
    },
    vote_count: {
      type: "int",
      default: 0,
    },
    keyword_ids: {
      type: "varchar",
      array: true,
      nullable: true,
    },
    director: {
      type: "varchar",
      nullable: true,
    }
  },
});

export default Movie;
