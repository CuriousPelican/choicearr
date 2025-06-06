import './movies.css'

export default function Movies({movies}){
   return (<div key={movies.id} className="child">
    <a href={`/details/${movies.id}`}>
      <div className='container'><img src={"https://image.tmdb.org/t/p/w500"+movies.poster_path} alt="failed to load image" height="150" width="100"></img>
      </div>
      <div className='text_container'>
      <h3 className='title'>{movies.title}</h3>
      <p className='director'>Réalisateur: {movies.director}</p>
      <p className='director'>{movies.release_date.substring(0,4)}</p>

      </div>
    </a>
  </div>)
}   