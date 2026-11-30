export default function validateMovieId(req, res, next) {
    const idText = req.params.id;

    if (idText.startsWith("0")) {
        return res.status(400).json({ error: "Invalid movie ID" });
    }

    for (const character of idText) {
        if (character < "0" || character > "9") {
            return res.status(400).json({ error: "Invalid movie ID" });
        }
    }

    const movieId = Number(idText);
    const largestMovieId = 2147483647;

    if (movieId > largestMovieId) {
        return res.status(400).json({ error: "Invalid movie ID" });
    }

    res.locals.movieId = movieId;
    next();
}
