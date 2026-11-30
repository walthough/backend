import { findAll, findById, create, replace, update, remove } from "../models/movieModel.js";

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

    try {
        const movie = await update(id, req.body);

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
