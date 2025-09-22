import MovieModel from "../models/movie.js";

const createMovie = async (req, res) => {
  const { title, releaseYear, director, actors, language, country } = req.body;
  try {
    if (!title || !releaseYear || !director || !actors || !language || !country)
      return res.status(400).json({ message: "Enter details" });

    const movie = await MovieModel.findOne({ title });
    if (movie) res.status(409).json({ message: "Movie Already Exist." });

    const newMovie = await MovieModel.create(req.body);
    res
      .status(201)
      .json({ message: "movie created successfully", Movie: newMovie });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const getAllMovies = async (req, res) => {
  try {
    const moviesData = await MovieModel.find();
    if (!moviesData)
      return res.status(404).json({ message: "No movies found" });
    res.json(moviesData);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const getMovieByTitle = async (req, res) => {
  const { title } = req.params;
  try {
    if (!title)
      return res
        .status(400)
        .json({ success: false, message: "Enter valid data" });

    const movieData = await MovieModel.findOne({ title });
    if (!movieData)
      return res
        .status(404)
        .json({ success: false, message: "Movie does not exist" });

    res
      .status(200)
      .json({ message: "Movie Fetched successfully", movie: movieData });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server error", error: error.message });
  }
};

const deleteMovieById = async (req, res) => {
  const { movieId } = req.params;
  try {
    if (!movieId)
      return res
        .status(400)
        .json({ success: false, message: "Movie Id required" });
    const movieData = await MovieModel.findByIdAndDelete(movieId);
    if (!movieData)
      return res
        .status(404)
        .json({ success: false, message: "Movie does not exist" });

    const movies = await MovieModel.find();
    res.status(200).json({
      success: true,
      message: "Movie deleted successfully",
      movies: movies,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export { createMovie, getAllMovies, getMovieByTitle, deleteMovieById };
