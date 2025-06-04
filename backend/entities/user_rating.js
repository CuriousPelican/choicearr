import typeorm from 'typeorm';

const UserRating = new typeorm.EntitySchema({
  name: 'UserRating',
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    user_id: {
      type: "int",
    },
    movie_id: {
      type: "int"
    },
    rating: {
      type: "int",
      check: "rating in (0, 1, 2, 3, 4)",
    }
  }
});

export default UserRating;
