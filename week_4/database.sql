-- Coursework reset script. Running it deletes all existing movie rows.
-- For local API setup, use schema.sql and optionally seed.sql.
DROP TABLE IF EXISTS movies;

CREATE TABLE movies (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    director VARCHAR(200) NOT NULL,
    release_year INTEGER NOT NULL
);



SELECT * FROM movies ORDER BY id;
