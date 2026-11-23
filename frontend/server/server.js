// LOCAL development ke liye: `npm run server`  (http://localhost:5000)
// Vercel par ye file use nahi hoti — wahan api/*.js chalte hain.
import app from "./app.js";
import { env } from "./config/env.js";
import { pool } from "./config/db.js";

const server = app.listen(env.port, () => console.log(`API running on http://localhost:${env.port}`));

const shutdown = () => server.close(() => pool.end().then(() => process.exit(0)));
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
