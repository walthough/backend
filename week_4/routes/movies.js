import express from "express";
import { getMovies } from "../controllers/movieController.js";
import { getMovieById } from "../controllers/movieController.js";
import { addMovie } from "../controllers/movieController.js";
import { replaceMovie } from "../controllers/movieController.js";
import { updateMovie } from "../controllers/movieController.js";
import { deleteMovie } from "../controllers/movieController.js";
import validateMovieId from "../middleware/validateMovieId.js";

const router = express.Router();

function validateMovie(body, partial = false) {
  const errors = [];
  const maximumYear = new Date().getFullYear() + 5;

  if (!partial && body.title === undefined) {
    errors.push("title is required");
  }

  if (
    body.title !== undefined &&
    (typeof body.title !== "string" || body.title.trim().length === 0)
  ) {
    errors.push("title must be a non-empty string");
  }

  if (!partial && body.year === undefined) {
    errors.push("year is required");
  }

  if (
    body.year !== undefined &&
    (
      !Number.isInteger(body.year) ||
      body.year < 1888 ||
      body.year > maximumYear
    )
  ) {
    errors.push("year must be a valid integer");
  }

  if (!partial && body.director === undefined) {
    errors.push("director is required");
  }

  if (
    body.director !== undefined &&
    (typeof body.director !== "string" || body.director.trim().length === 0)
  ) {
    errors.push("director must be a non-empty string");
  }

  return errors;
}

router.get("/", getMovies);

router.get("/:id", validateMovieId, getMovieById);

router.post("/", addMovie);

router.put("/:id", validateMovieId, replaceMovie);

router.patch("/:id", validateMovieId, updateMovie);

router.delete("/:id", validateMovieId, deleteMovie);







export default router;
