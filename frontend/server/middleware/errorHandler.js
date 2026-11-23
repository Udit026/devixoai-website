// Galat URL ke liye 404, aur koi bhi unexpected error ke liye safe 500 (andar ki detail user ko nahi dikhti).
import { env } from "../config/env.js";

export function notFound(req, res) {
  res.status(404).json({ ok: false, message: "Not found." });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  // Bahut bada / kharab JSON body
  if (err.type === "entity.parse.failed") return res.status(400).json({ ok: false, message: "Invalid JSON." });
  if (err.type === "entity.too.large") return res.status(413).json({ ok: false, message: "Request too large." });
  // CORS se rok diya gaya
  if (err.message === "Not allowed by CORS") return res.status(403).json({ ok: false, message: "Origin not allowed." });

  console.error(err);
  res.status(500).json({
    ok: false,
    message: "Something went wrong. Please try again.",
    ...(env.isProd ? {} : { debug: err.message }),
  });
}
