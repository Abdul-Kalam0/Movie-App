import axios from "axios";
import { useEffect, useState } from "react";

const MovieByTitle = ({ title }) => {
  const [movie, setMovie] = useState(null);
  useEffect(() => {
    axios
      .get(`/api/movies/${title}`)
      .then((response) => setMovie(response.data.movie))
      .catch((error) => console.error(error));
  }, []);
  // console.log(movie);

  return (
    <>
      {movie && (
        <div>
          <h2>{movie.title}</h2>
          <p>Director: {movie.director}</p>
          <p>Country: {movie.country}</p>
          <p>Release Year: {movie.releaseYear}</p>
          <p>Actors: {movie.actors.join(", ")}</p>
          <p>Rating: {movie.rating}</p>
        </div>
      )}
    </>
  );
};

export default MovieByTitle;
