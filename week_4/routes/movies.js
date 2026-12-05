import express from "express";
import authenticate from "../middleware/authenticate.js";
import authorize from "../middleware/authorize.js";
import { getMovies } from "../controllers/movieController.js";
import { getMovieById } from "../controllers/movieController.js";
import { addMovie } from "../controllers/movieController.js";
import { replaceMovie } from "../controllers/movieController.js";
import { updateMovie } from "../controllers/movieController.js";
import { deleteMovie } from "../controllers/movieController.js";
import validateMovieId from "../middleware/validateMovieId.js";
import validateMovie from "../middleware/validateMovie.js";
import { movieCreateSchema, movieUpdateSchema } from "../validation/movieValidation.js";


const router = express.Router();

router.get("/", getMovies);

router.get("/:id", validateMovieId, getMovieById);

router.post("/", authenticate, validateMovie(movieCreateSchema), addMovie);

router.put("/:id", authenticate, validateMovieId, validateMovie(movieCreateSchema), replaceMovie);

router.patch("/:id", authenticate, validateMovieId, validateMovie(movieUpdateSchema), updateMovie);

router.delete("/:id", authenticate, authorize("admin"), validateMovieId, deleteMovie);







export default router;
