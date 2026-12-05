import "dotenv/config";
import express from "express";
import morgan from "morgan";
import pool from "./db.js";
import movieRouter from "./routes/movies.js";
import notFoundHandler from "./middleware/notFoundHandler.js";
import errorHandler from "./middleware/errorHandler.js";
import authRouter from "./routes/auth.js";

const app = express();

function simpleLogger(req,res, next){
    console.log(req.method, req.originalUrl);
    next();
}

app.use(express.json());

app.use(morgan("dev"));

const port = Number(process.env.PORT);

app.listen(port, () => {
    console.log("Server running on http://localhost:" + port);
});

app.use("/movies", movieRouter);
app.use("/auth", authRouter)

app.get("/health/database", async (req, res, next) => {
    try {
        const result = await pool.query("SELECT NOW() AS database_time");

        res.json({
            status: "ok",
            databaseTime: result.rows[0].database_time
        });
    } catch (error) {
        next(error);
    }
});

app.use(notFoundHandler);
app.use(errorHandler);

