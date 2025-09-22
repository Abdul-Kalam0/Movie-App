import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

import moviesRoute from "./routes/movie.js";

//Movie
app.use("/api/movies", moviesRoute);

export default app;
