// Database ka kaam: inquiries table mein insert / read.
// SQL yahin rehti hai, controller mein nahi. Hamesha $1, $2 (parameterized) use karo — SQL injection se bachata hai.
import { query } from "../config/db.js";

export async function createInquiry(data, meta = {}) {
  const sql = `
    INSERT INTO inquiries
      (name, email, company, phone, service, product, budget, description, ip_address, user_agent)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
    RETURNING id, created_at`;
  const params = [
    data.name,
    data.email,
    data.company,
    data.phone,
    data.service,
    data.service === "Product demo" ? data.product : null, // product sirf demo ke liye
    data.budget,
    data.description,
    meta.ip ?? null,
    (meta.userAgent ?? "").slice(0, 300) || null,
  ];
  const { rows } = await query(sql, params);
  return rows[0];
}

// Spam rokne ke liye: is IP se pichhle `windowMin` minute mein kitni inquiries aayi.
// (Memory ki jagah database use kiya hai, kyunki Vercel par har request alag instance par ja sakti hai.)
export async function countRecentByIp(ip, windowMin) {
  if (!ip) return 0;
  const { rows } = await query(
    `SELECT count(*)::int AS n FROM inquiries
     WHERE ip_address = $1 AND created_at > now() - make_interval(mins => $2)`,
    [ip, windowMin]
  );
  return rows[0].n;
}
