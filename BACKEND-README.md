# Backend (Vercel par, isi frontend folder mein)

Express + PostgreSQL backend isi `frontend/` folder ke andar hai. Git par push karo -> Vercel frontend aur backend
dono ek saath deploy kar deta hai. Alag server / alag hosting ki zarurat nahi.
Contact form same domain ke `/api/inquiries` par data bhejta hai, isliye CORS ki bhi koi dikkat nahi.

## Naye folders / files (kahan kya hai)
```
frontend/
  api/                          <- VERCEL FUNCTIONS (Vercel inhe apne aap /api/... bana deta hai)
    inquiries.js                   POST /api/inquiries   (contact form)
    health.js                      GET  /api/health      (server + DB check)
  server/                       <- ASLI BACKEND CODE (Express)
    app.js                         Express setup: security, CORS, JSON, routes, errors
    server.js                      sirf LOCAL ke liye (npm run server)
    config/env.js                  environment variables
    config/db.js                   PostgreSQL connection
    routes/index.js                saare routes (+ /health)
    routes/inquiry.routes.js       POST /api/inquiries
    controllers/inquiry.controller.js   validate -> spam limit -> save -> email -> response
    validators/inquiry.validator.js     form ke rules + dropdown values
    models/inquiry.model.js        database queries (INSERT, spam count)
    services/mail.service.js       OPTIONAL email notification
    middleware/errorHandler.js     404 + safe 500
    scripts/migrate.js             npm run db:migrate (table banata hai)
  sql/schema.sql                <- DATABASE: inquiries table
  vercel.json                   <- React Router pages ke liye rewrite (/api ko chhodkar)
  vite.config.js                <- local dev mein /api ko localhost:5000 par bhejta hai
  src/services/inquiry.js       <- form ab /api/inquiries par bhejta hai (purani file replace)
  .env.example                  <- saari settings ka template
  package.json                  <- naye packages + scripts (neeche dekho)
```

## Aapko kya karna hai (step by step)

### 1) Files apne project mein daalo
Is zip ke `frontend/` ke andar ki files apne `frontend/` mein copy karo.
**Ye 3 files merge karni hain (overwrite mat karo, agar aapne unme apna kuch badla hai):**
- `package.json` -> ye `dependencies` mein jodo: `cors`, `dotenv`, `express`, `helmet`, `nodemailer`, `pg`, `zod`
  aur `scripts` mein: `"server": "node server/server.js"`, `"server:watch": "node --watch server/server.js"`, `"db:migrate": "node server/scripts/migrate.js"`
  (Ya terminal mein: `npm i cors dotenv express helmet nodemailer pg zod`, aur scripts haath se jodo.)
- `vite.config.js` -> `server: { proxy: { '/api': 'http://localhost:5000' } }` jodo.
- `vercel.json` -> agar aapka pehle se hai to uske `rewrites` mein `"source": "/((?!api/).*)"` wali line rakho
  (matlab: `/api` ko chhodkar baaki sab `index.html` par jaye).

Baaki sab files naye hain, seedha copy kar do. `src/services/inquiry.js` purani file ki jagah aayegi.
Phir `npm install` chalao aur `package-lock.json` commit karo.

### 2) PostgreSQL database banao (free)
**Neon** (neon.tech) ya **Supabase** par ek project banao.
- Connection string **"Pooled"** wali lena (Vercel jaise serverless ke liye zaruri hai).
- Table banane ke 2 tareeke (koi ek):
  - Neon/Supabase ke **SQL Editor** mein `sql/schema.sql` ka poora content paste karke Run karo, **ya**
  - Local `.env` mein `DATABASE_URL` us cloud URL par rakhkar `npm run db:migrate` chalao.

### 3) Vercel mein Environment Variables
Vercel -> Project -> Settings -> Environment Variables:
| Name | Value |
|---|---|
| `DATABASE_URL` | Neon/Supabase ka pooled URL |
| `DATABASE_SSL` | `true` |
| `NOTIFY_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | OPTIONAL — email notification chahiye to |
| `RATE_LIMIT_MAX`, `RATE_LIMIT_WINDOW_MIN` | OPTIONAL — default 5 inquiries / 15 minute / IP |

`VITE_INQUIRY_ENDPOINT` ab **mat** daalo (agar pehle daala tha to hata do) — form apne aap `/api/inquiries` use karega.

### 4) Git push -> Vercel redeploy
Push karo. Deploy ke baad check karo: `https://<aapki-site>/api/health` -> `{"ok":true}`.
Phir Contact form se ek test inquiry bhejo aur database mein dekho.

## Local par chalane ke liye
```
cp .env.example .env     # DATABASE_URL bharo (local Postgres ya Neon URL)
npm run db:migrate       # table banao (ek baar)
npm run server           # terminal 1 -> backend http://localhost:5000
npm run dev              # terminal 2 -> website http://localhost:5173
```

## Inquiries kaise dekhein
Abhi admin page nahi hai. Neon/Supabase ke SQL editor, pgAdmin ya DBeaver mein:
```sql
SELECT id, created_at, name, email, service, product, status FROM inquiries ORDER BY created_at DESC;
UPDATE inquiries SET status = 'contacted', updated_at = now() WHERE id = 12;
```

## Dhyan rakhne wali baatein
- **Dropdown badlo to 3 jagah badlo:** `src/pages/Contact.jsx` (frontend), `server/validators/inquiry.validator.js` aur `sql/schema.sql` (+ database par `ALTER TABLE`).
- **Spam limit** database se chalta hai (ek IP se 15 minute mein 5). Ye Vercel ke har instance par sahi kaam karta hai.
- **Vercel Hobby (free) plan:** functions ka time limit chhota hota hai (10s), form ke liye kaafi hai. SMTP slow ho to email notification form ko dheema kar sakta hai.
- **Alag domain se backend chalana ho** (Vercel ke bahar): us server par `CORS_ORIGINS=https://aapka-domain` set karo aur Vercel mein `VITE_INQUIRY_ENDPOINT=https://backend-url/api/inquiries` daalo.

## API
`POST /api/inquiries` (JSON)
| Field | Required | Allowed |
|---|---|---|
| name | Haan | max 120 |
| email | Haan | valid email |
| service | Haan | AI & automation, Software development, Product demo, Technology consulting, Other |
| description | Haan | max 5000 |
| company, phone | Nahi | max 160 / 40 |
| budget | Nahi | Exploring, Range agreed, Prefer to discuss |
| product | Nahi | clicknshare, net2school, kiddy-wallet (sirf "Product demo" ke saath save hota hai) |

Responses: `201 {ok:true,id}` · `400 {errors:{field:msg}}` · `403` galat origin · `413` badi body · `429` bahut requests · `500` server error.
