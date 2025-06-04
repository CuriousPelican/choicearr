import typeorm from 'typeorm';

const UserRelevance = new typeorm.EntitySchema({
  name: 'UserRelevance',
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
    relevance: {
      type: "int"
    }
  }
});

export default UserRelevance;
