import express from "express";
const router = express.Router();

import {
  createMovie,
  getAllMovies,
  getMovieByTitle,
  deleteMovieById
} from "../controllers/movies.controller.js";

router.post("/", createMovie);
router.get("/", getAllMovies);
router.get("/:title", getMovieByTitle);
router.delete("/:movieId", deleteMovieById)

export default router;
