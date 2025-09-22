import { useState, useEffect } from "react";
import axios from "axios";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    axios
      .get("/api/movies")
      .then((response) => setMovies(response.data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []); // ✅ added [] so it runs only once

  const changeHandle = async (movieId) => {
    try {
      const response = await axios.delete(`/api/movies/${movieId}`);
      if (response.data.success) {
        setMovies(response.data.movies);
        alert(response.data.message);
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Error deleting movie:", error);
      alert(
        error.response?.data?.message ||
          "Something went wrong while deleting the movie"
      );
    }
  };

  // console.log(movies);
  return (
    <>
      <h1>Movies Title</h1>
      {loading ? (
        <p>Loading Movies...</p>
      ) : (
        <div>
          <ul>
            {movies.length > 0 &&
              movies.map((m) => (
                <li key={m._id}>
                  {m.title}{" "}
                  <button
                    onClick={() => {
                      console.log("Deleting movie ID:", m._id);
                      changeHandle(m._id);
                    }}
                  >
                    Delete
                  </button>
                </li>
              ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default Movies;
