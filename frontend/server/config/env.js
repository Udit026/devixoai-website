// Saari environment variables ek jagah.
// Local par .env file se, Vercel par Project Settings -> Environment Variables se aati hain.
import "dotenv/config";

const list = (v) => (v || "").split(",").map((s) => s.trim()).filter(Boolean);

export const env = {
  port: Number(process.env.PORT) || 5000,
  isProd: process.env.NODE_ENV === "production",
  isVercel: Boolean(process.env.VERCEL), // Vercel khud ye set karta hai
  databaseUrl: process.env.DATABASE_URL,
  databaseSsl: process.env.DATABASE_SSL === "true",
  // Same-domain (Vercel) par CORS ki zarurat nahi padti. Alag domain se form bhejna ho tab hi bharo.
  corsOrigins: list(process.env.CORS_ORIGINS),
  // Vercel / proxy ke peeche asli IP padhne ke liye
  trustProxy: process.env.TRUST_PROXY ? Number(process.env.TRUST_PROXY) : process.env.VERCEL ? 1 : 0,
  rateLimit: {
    windowMin: Number(process.env.RATE_LIMIT_WINDOW_MIN) || 15,
    max: Number(process.env.RATE_LIMIT_MAX) || 5,
  },
  mail: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.MAIL_FROM,
    to: process.env.NOTIFY_EMAIL,
  },
};

if (!env.databaseUrl) {
  // Vercel par process.exit nahi karte, error throw karte hain taaki logs mein saaf dikhe
  throw new Error("DATABASE_URL set nahi hai. (.env file ya Vercel Environment Variables check karo.)");
}
