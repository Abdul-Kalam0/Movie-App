import mongoose from "mongoose";
import { model } from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    releaseYear: {
      type: Number,
      required: true,
      min: 1888, // the year of the first film
    },
    genre: {
      type: [String],
      required: true,
    },
    director: {
      type: String,
      required: true,
      trim: true,
    },
    actors: {
      type: [String],
      default: [],
    },
    language: {
      type: String,
      required: false,
      trim: true,
    },
    country: {
      type: String,
      required: false,
      trim: true,
    },
    rating: {
      type: Number,
      required: false,
      min: 0,
      max: 10,
    },
    plot: {
      type: String,
      required: false,
    },
    awards: {
      type: String,
      required: false,
    },
    posterUrl: {
      type: String,
      required: false,
    },
    trailerUrl: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

const Movie = model("Movie", movieSchema);

export default Movie;
