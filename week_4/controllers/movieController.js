import { findAll, findById, create, replace, update, remove } from "../models/movieModel.js";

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

export async function getMovies(req, res, next) {
    const { director, year, sortBy = "id" } = req.query;

    if (!["id", "year", "title"].includes(sortBy)) {
        return res.status(400).json({ error: "sortBy must be id, year or title" });
    }

    if (director !== undefined && typeof director !== "string") {
        return res.status(400).json({ error: "Enter one director" });
    }

    const releaseYear = Number(year);
    if (year !== undefined && (typeof year !== "string" || year.trim() === "" || !Number.isInteger(releaseYear))) {
        return res.status(400).json({ error: "year must be an integer" });
    }

    try {
    const filters = { director, sortBy };

    if (year !== undefined) {
        filters.year = releaseYear;
    }

    const movies = await findAll(filters);
    res.json(movies);
} catch (error) {
    next(error);
}
}

export async function getMovieById(req,res,next){
    const id = res.locals.movieId;

    try {
        const movie = await findById(id);

        if (movie === undefined){
            return res.status(404).json({ error: "Movie not found" });
        }
        res.json(movie);
    }
    catch (error){
        next(error);
    }
}

export async function addMovie(req, res, next){
    const errors = validateMovie(req.body);
    if(errors.length > 0){
        return res.status(400).json({
            error: {
                code: "VALIDATION_ERROR",
                message: "Movie data is invalid",
                details: errors
            }
        });

    }
    

    try{
        const movie = await create(req.body);
        res.status(201).json(movie);
    }
    catch (error){
        next(error);
    }
}

export async function replaceMovie(req, res, next){
    const id = res.locals.movieId;

    const errors = validateMovie(req.body);

    if(errors.length > 0){
        return res.status(400).json({
            error: {
                code: "VALIDATION_ERROR",
                message: "Movie data is invalid",
                details: errors
            }
        });
    }

    try{
        const movie = await replace(id, req.body);

        if(movie === undefined){
            return res.status(404).json({
                error: "Movie not found"
            });
        }
        res.json(movie);
    }
    catch(error){
        next(error);
    }
}

export async function updateMovie(req, res, next) {
    const id = res.locals.movieId;
    const body = req.body || {};
    const errors = validateMovie(body, true);

    if (errors.length > 0) {
        return res.status(400).json({ error: "Invalid movie data", details: errors });
    }

    if (body.title === undefined && body.director === undefined && body.year === undefined) {
        return res.status(400).json({ error: "Send at least one movie field" });
    }

    try {
        const movie = await update(id, body);

        if (movie === undefined) {
            return res.status(404).json({ error: "Movie not found" });
        }

        res.json(movie);
    } catch (error) {
        next(error);
    }
};

export async function deleteMovie(req, res, next){
    const id = res.locals.movieId;

    try {
        const deleted = await remove(id);

        if (!deleted) {
            return res.status(404).json({ error: "Movie not found" });
        }

        res.status(204).end();
    } catch (error) {
        next(error);
    }
}
