// ============ CONTACT FORM — BACKEND CONNECTION ============
// Contact form data yahin se bheja jata hai.
//
// Abhi backend nahi hai, isliye:
//   - `npm run dev` (local) mein form success dikhata hai (sirf test ke liye, data kahin nahi jata)
//   - Production build mein jab tak endpoint set nahi hota, form "couldn't send" error dikhata hai
//     (jhoota success nahi dikhata).
//
// KAISE CONNECT KAREIN:
//   1. frontend folder mein `.env` file banao:   VITE_INQUIRY_ENDPOINT=https://your-api-or-formspree-url
//   2. Wo URL JSON POST accept kare (Formspree, Getform, ya apna backend sab chalte hain).
//   3. Build karo — bas.
//
// data = { name, email, company, phone, service, product, budget, description }
export async function submitInquiry(data) {
  const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT;

  if (!endpoint) {
    if (import.meta.env.DEV) {
      console.warn("[inquiry] VITE_INQUIRY_ENDPOINT set nahi hai — dev mode mein sirf simulate ho raha hai.", data);
      await new Promise((r) => setTimeout(r, 600));
      return;
    }
    throw new Error("Inquiry endpoint is not configured.");
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Inquiry failed with status ${res.status}`);
}
