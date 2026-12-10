# Movie Catalog API

A REST API built with Node.js, Express, and PostgreSQL. Anyone can
browse movies, signed-in users can add and edit them, and admins can
delete them. The API started as a backend course project.

## Quick start

You'll need Node.js 22, PostgreSQL, and pgAdmin for the steps below.

1. Clone the repo and open PowerShell in the repo root. Install dependencies
   and copy the environment template:

   ```powershell
   cd week_4
   npm.cmd ci
   Copy-Item .env.example .env
   ```

2. In pgAdmin, create a database named `movie_api_dev`. Open its Query
   Tool and run [`schema.sql`](week_4/schema.sql). To load sample movies,
   run [`seed.sql`](week_4/seed.sql) once.

3. In `week_4/.env`, set `PGUSER` and `PGPASSWORD` to your local PostgreSQL
   credentials and set `PGDATABASE=movie_api_dev`. Generate a secret with
   the following command and paste the output into `JWT_SECRET`:

   ```powershell
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
   ```

4. From `week_4`, start the server:

   ```powershell
   npm.cmd start
   ```

5. Open `/health/database` on the localhost URL printed by the server.
   Expect `"status": "ok"`. Open `/movies` to see the catalog. Use
   [`requests.http`](week_4/requests.http) to try registration and login.
