// Saare routes ek jagah. Naya feature aaye to yahan ek line jodo.
import { Router } from "express";
import { pool } from "../config/db.js";
import inquiryRoutes from "./inquiry.routes.js";

const router = Router();

// GET /api/health  <- hosting (Render/Railway) isse check karti hai ki server + DB zinda hain
router.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true });
  } catch {
    res.status(503).json({ ok: false });
  }
});

router.use("/inquiries", inquiryRoutes);

export default router;
