// POST /api/inquiries ka logic: validate -> spam limit -> database mein save -> (optional) email -> response.
import { inquirySchema } from "../validators/inquiry.validator.js";
import { createInquiry, countRecentByIp } from "../models/inquiry.model.js";
import { sendInquiryNotification } from "../services/mail.service.js";
import { env } from "../config/env.js";

export async function submitInquiry(req, res, next) {
  try {
    const parsed = inquirySchema.safeParse(req.body);
    if (!parsed.success) {
      // { errors: { email: "Enter a valid email address.", ... } }
      const errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] ?? "form";
        if (!errors[key]) errors[key] = issue.message;
      }
      return res.status(400).json({ ok: false, message: "Please check the form fields.", errors });
    }

    // Spam limit: ek IP se limited inquiries (RATE_LIMIT_MAX per RATE_LIMIT_WINDOW_MIN)
    const recent = await countRecentByIp(req.ip, env.rateLimit.windowMin);
    if (recent >= env.rateLimit.max) {
      return res.status(429).json({ ok: false, message: "Too many requests. Please try again later." });
    }

    const row = await createInquiry(parsed.data, { ip: req.ip, userAgent: req.get("user-agent") });

    // Vercel par response bhejte hi function band ho sakta hai, isliye email ka intezaar karte hain.
    // (Email fail ho to bhi inquiry save rehti hai — mail.service.js error khud sambhalta hai.)
    await sendInquiryNotification(parsed.data, row.id);

    return res.status(201).json({ ok: true, id: row.id, message: "Inquiry received." });
  } catch (err) {
    next(err);
  }
}
