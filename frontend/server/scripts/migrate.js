// `npm run db:migrate` — sql/schema.sql database par chala deta hai (table banata hai).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pool } from "../config/db.js";

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../sql/schema.sql");

try {
  await pool.query(fs.readFileSync(file, "utf8"));
  console.log("Database ready: inquiries table created/up to date.");
} catch (err) {
  console.error("Migration failed:", err.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
