import MovieBox from "./MovieBox";
import { useState, useEffect } from "react";
import axios from "axios";

function MoviesList({ searchTitle, searchRate }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/movies")
      .then((res) => setMovies(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredMovies = movies.filter((movie) => {
    const matchTitle = movie.title
      .toLowerCase()
      .includes(searchTitle.toLowerCase());

    const matchRate =
      searchRate === "" || movie.rating == searchRate;

    return matchTitle && matchRate;
  });

  return (
    <div className="MoviesListContainer">
      {filteredMovies.length > 0 ? (
        filteredMovies.map((movie) => (
          <MovieBox movie={movie} key={movie.id} />
        ))
      ) : (
        <p>No movies found</p>
      )}
    </div>
  );
}

export default MoviesList;
