function MovieBox({ movie }) {
  return (
    <div className="MovieBoxContainer">
      <img className="MoviePoster" src={movie.posterURL} alt={movie.title} />
      <h2>Rating : {movie.rating}</h2>
      <h2 className="MovieBoxTitle">{movie.title}</h2>
      <h3>{movie.description}</h3>
    </div>
  );
}

export default MovieBox;
