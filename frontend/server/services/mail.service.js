// OPTIONAL: nayi inquiry aane par aapko email notification.
// SMTP_HOST / NOTIFY_EMAIL .env mein khaali hain to ye kuch nahi karta.
// Email fail ho jaye to bhi inquiry database mein save rehti hai (user ko error nahi dikhta).
import nodemailer from "nodemailer";
import { env } from "../config/env.js";

const enabled = Boolean(env.mail.host && env.mail.to);
const transporter = enabled
  ? nodemailer.createTransport({
      host: env.mail.host,
      port: env.mail.port,
      secure: env.mail.port === 465,
      auth: env.mail.user ? { user: env.mail.user, pass: env.mail.pass } : undefined,
    })
  : null;

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export async function sendInquiryNotification(data, id) {
  if (!enabled) return;
  try {
    await transporter.sendMail({
      from: env.mail.from,
      to: env.mail.to,
      replyTo: data.email,
      subject: `New inquiry #${id}: ${data.service} — ${data.name}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Company: ${data.company ?? "-"}`,
        `Phone: ${data.phone ?? "-"}`,
        `Service: ${data.service}`,
        `Product: ${data.product ?? "-"}`,
        `Budget: ${data.budget ?? "-"}`,
        "",
        data.description,
      ].join("\n"),
      html: `<h3>New inquiry #${id}</h3>
        <p><b>Name:</b> ${esc(data.name)}<br><b>Email:</b> ${esc(data.email)}<br>
        <b>Company:</b> ${esc(data.company ?? "-")}<br><b>Phone:</b> ${esc(data.phone ?? "-")}<br>
        <b>Service:</b> ${esc(data.service)}<br><b>Product:</b> ${esc(data.product ?? "-")}<br>
        <b>Budget:</b> ${esc(data.budget ?? "-")}</p>
        <p style="white-space:pre-wrap">${esc(data.description)}</p>`,
    });
  } catch (err) {
    console.error("Notification email failed:", err.message);
  }
}
