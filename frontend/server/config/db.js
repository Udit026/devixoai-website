// PostgreSQL connection pool.
// Vercel (serverless) par har function instance ko sirf 1 connection chahiye, warna database ke connections khatam ho jate hain.
// Isliye Neon / Supabase ka "pooled" connection URL use karo (README dekho).
import pg from "pg";
import { env } from "./env.js";

export const pool = new pg.Pool({
  connectionString: env.databaseUrl,
  ssl: env.databaseSsl ? { rejectUnauthorized: false } : false,
  max: env.isVercel ? 1 : 10,
  idleTimeoutMillis: env.isVercel ? 10_000 : 30_000,
  connectionTimeoutMillis: 8_000,
  allowExitOnIdle: env.isVercel,
});

pool.on("error", (err) => console.error("Postgres pool error:", err.message));

// Simple helper: query("SELECT ... WHERE id = $1", [id])
export const query = (text, params) => pool.query(text, params);
