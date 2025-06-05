// import axios from "axios";
// import useUpdateBackend from "./useUpdateBackend.js";


// export function updateFilm(){
//     const {movies,get}=useUpdateBackend()
//     function update(){
//         movies.map(movie=>
//             axios.post("http://localhost:8000/movies/new",{
//                 title:movie.title,
//                 adult:movie.adult,
//                 backdrop_path:movie.backdrop_path,
//                 genre_ids:movie.genre_ids,
//                 id:movie.id,
//                 original_language:movie.original_language,
//                 original_title:movie.original_title,
//                 overview:movie.overview,
//                 popularity:movie.popularity,
//                 poster_path:movie.poster_path,
//                 release_date:movie.release_date,
//                 vote_average:movie.vote_average,
//                 vote_count:movie.vote_count,
//                 keyword_ids:movie.keyword_ids,
//                 director:movie.director,
//             })
//             .then(function(res){
//                 console.log("Le résultat de la requête POST est",res)
//                 console.log(movies, "la")
//             })
//             .catch(function(error){
//                 console.log(error)
//             })
//         )}
//         return update
//     }

import axios from "axios";

export function updateFilm() {
  const update = async () => {
    try {
      const res = await axios.post("http://localhost:8000/update");
      console.log("Update completed. Movies updated:", res.data.count);
    } catch (error) {
      console.error("Failed to update movies:", error);
    }
  };

  return { update };
}