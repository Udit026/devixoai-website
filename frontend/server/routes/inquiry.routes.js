// /api/inquiries ke routes. Naya route (jaise GET list for admin) yahin jodo.
import { Router } from "express";
import { submitInquiry } from "../controllers/inquiry.controller.js";

const router = Router();

// POST /api/inquiries   <- frontend ka Contact form yahan data bhejta hai
router.post("/", submitInquiry);

export default router;
