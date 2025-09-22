import React from "react";
import axios from "axios";
import { useState } from "react";

const AddBookForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    releaseYear: "",
    director: "",
    actors: "",
    language: "",
    country: "",
    rating: "",
    plot: "",
    awards: "",
    posterUrl: "",
    trailerUrl: "",
  });

  const changeHandle = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "releaseYear" || name === "rating" ? parseInt(value) : value,
    }));
  };

  const submitHandle = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/api/movies", formData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      // Axios automatically throws for status codes outside 2xx by default,
      // so if this line is reached, it's a success.
      console.log("Added movie:", response.data);
    } catch (error) {
      // Handle errors

      if (error.response) {
        // The server responded but with status outside 2xx
        console.error("Error response status:", error.response.status);
        console.error("Error data:", error.response.data);
      } else if (error.request) {
        // Request was made, but no response was received
        console.error("No response received:", error.request);
      } else {
        // Something else happened in setting up the request (wrong config, etc.)
        console.error("Error setting up request:", error.message);
      }
    }
  };

  // console.log(formData.title);

  return (
    <>
      <div>
        <h1>Add New Movie</h1>
        <form onSubmit={submitHandle}>
          <label htmlFor="title">Title: *</label> <br />
          <input
            id="title"
            name="title"
            value={formData.title}
            type="text"
            required={true}
            onChange={changeHandle}
          />
          <br />
          <br />
          <label htmlFor="releaseYear">Release Year: *</label> <br />
          <input
            id="releaseYear"
            name="releaseYear"
            value={formData.releaseYear}
            type="number"
            required={true}
            onChange={changeHandle}
          />
          <br />
          <br />
          <label htmlFor="genre">Genre: *</label> <br />
          <input
            id="genre"
            name="genre"
            value={formData.genre}
            type="text"
            required={true}
            onChange={changeHandle}
          />
          <br />
          <br />
          <label htmlFor="director">Director: *</label> <br />
          <input
            id="director"
            name="director"
            value={formData.director}
            type="text"
            required={true}
            onChange={changeHandle}
          />
          <br />
          <br />
          <label htmlFor="actors">Actors:</label> <br />
          <input
            id="actors"
            name="actors"
            value={formData.actors}
            type="text"
            onChange={changeHandle}
          />
          <br />
          <br />
          <label htmlFor="language">Language:</label> <br />
          <input
            id="language"
            name="language"
            value={formData.language}
            type="text"
            onChange={changeHandle}
          />
          <br />
          <br />
          <label htmlFor="country">Country:</label> <br />
          <input
            id="country"
            name="country"
            value={formData.country}
            type="text"
            onChange={changeHandle}
          />
          <br />
          <br />
          <label htmlFor="rating">Rating (1-10):</label> <br />
          <input
            id="rating"
            name="rating"
            value={formData.rating}
            type="number"
            onChange={changeHandle}
          />
          <br />
          <br />
          <label htmlFor="plot">Plot:</label> <br />
          <input
            id="plot"
            name="plot"
            value={formData.plot}
            type="text"
            onChange={changeHandle}
          />
          <br />
          <br />
          <label htmlFor="awards">Awards:</label> <br />
          <input
            id="awards"
            name="awards"
            value={formData.awards}
            type="text"
            onChange={changeHandle}
          />
          <br />
          <br />
          <label htmlFor="posterUrl">Poster Url:</label> <br />
          <input
            id="posterUrl"
            name="posterUrl"
            value={formData.posterUrl}
            type="text"
            onChange={changeHandle}
          />
          <br />
          <br />
          <label htmlFor="trailerUrl">Trailer Url:</label> <br />
          <input
            id="trailerUrl"
            name="trailerUrl"
            value={formData.trailerUrl}
            type="text"
            onChange={changeHandle}
          />
          <br />
          <br />
          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
};

export default AddBookForm;
