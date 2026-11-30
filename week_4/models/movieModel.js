import pool from "../db.js";

export async function findAll({ director, year, sortBy }) {
    const databaseResult = await pool.query(`
        SELECT id, title, director, release_year AS year
        FROM movies
        ORDER BY id
    `);

    let movies = databaseResult.rows;

    if (director !== undefined) {
        const directorName = director.toLowerCase();
        movies = movies.filter((movie) =>
            movie.director.toLowerCase() === directorName
        );
    }

    if (year !== undefined) {
        movies = movies.filter((movie) => movie.year === year);
    }

    if (sortBy === "year") {
        movies.sort((a, b) => a.year - b.year);
    } else if (sortBy === "title") {
        movies.sort((a, b) => a.title.localeCompare(b.title));
    }

    return movies;
}

export async function findById(id) {
    const result = await pool.query(`
        SELECT
        id,
        title,
        director,
        release_year AS year
        FROM movies
        WHERE id = $1
        `, [id]);

    return result.rows[0];
}

export async function create(movie) {
    const { title, director, year } = movie;

    const result = await pool.query(`
        INSERT INTO movies (title, director, release_year)
        VALUES ($1, $2, $3)
        RETURNING id, title, director, release_year AS year
    `, [title, director, year]);

    return result.rows[0];
}

export async function replace(id, movie) {
    const { title, director, year } = movie;

    const result = await pool.query(`
        UPDATE movies
        SET title = $1,
            director = $2,
            release_year = $3
        WHERE id = $4
        RETURNING id, title, director, release_year AS year
    `, [title, director, year, id]);

    return result.rows[0];
}

export async function update(id, updates) {
    const allowedFields = {
        title: "title",
        director: "director",
        year: "release_year"
    };

    const changes = [];
    const values = [];

    for (const field of Object.keys(allowedFields)) {
        if (updates[field] !== undefined) {
            const column = allowedFields[field];
            values.push(updates[field]);
            changes.push(`${column} = $${values.length}`);
        }
    }

    values.push(id);
    const idParameter = values.length;

    const result = await pool.query(`
        UPDATE movies
        SET ${changes.join(", ")}
        WHERE id = $${idParameter}
        RETURNING id, title, director, release_year AS year
    `, values);

    return result.rows[0];
}

export async function remove(id) {
    const result = await pool.query(`
        DELETE FROM movies
        WHERE id = $1
        RETURNING id
    `, [id]);

    return result.rows.length > 0;
}
