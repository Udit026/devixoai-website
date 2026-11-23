// Express app ka setup (security, CORS, JSON, routes, errors).
// Local par server/server.js isse chalata hai, Vercel par api/*.js isse use karte hain.
import express from "express";
import helmet from "helmet";
import cors from "cors";
import { env } from "./config/env.js";
import routes from "./routes/index.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.set("trust proxy", env.trustProxy); // proxy ke peeche asli IP ke liye
app.use(helmet());

// CORS: apni hi site (same domain) hamesha allowed. Dusri site tab hi jab CORS_ORIGINS mein ho (local mein localhost bhi).
app.use(
  cors((req, cb) => {
    const origin = req.header("Origin");
    let allowed = !origin; // curl / health-check
    if (origin) {
      const host = req.header("x-forwarded-host") || req.header("host");
      try {
        allowed =
          new URL(origin).host === host ||
          env.corsOrigins.includes(origin) ||
          // Local development mein localhost allowed (Vite proxy Host badal deta hai). Production mein band.
          (!env.isProd && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin));
      } catch {
        allowed = false;
      }
    }
    if (!allowed) return cb(new Error("Not allowed by CORS"));
    cb(null, { origin: true, methods: ["GET", "POST", "OPTIONS"] });
  })
);

app.use(express.json({ limit: "10kb" })); // chhoti body — spam / abuse se bachata hai

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;
