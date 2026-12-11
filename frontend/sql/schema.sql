-- ============ DEVIXO INDIA — DATABASE SCHEMA (PostgreSQL 13+) ============
-- Chalane ka tareeka:   npm run db:migrate
-- Ya manually:          psql "$DATABASE_URL" -f sql/schema.sql
-- Ye file dobara chalane par bhi safe hai (IF NOT EXISTS).

CREATE TABLE IF NOT EXISTS inquiries (
  id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

  -- Contact form ke fields (frontend: src/pages/Contact.jsx)
  name         VARCHAR(120) NOT NULL,
  email        VARCHAR(254) NOT NULL,
  company      VARCHAR(160),
  phone        VARCHAR(40),
  service      VARCHAR(40)  NOT NULL,
  product      VARCHAR(40),                 -- sirf "Product demo" ke time
  budget       VARCHAR(40),
  description  TEXT         NOT NULL,

  -- Aapki team ke kaam ke liye
  status       VARCHAR(20)  NOT NULL DEFAULT 'new',   -- new | contacted | closed
  notes        TEXT,                                  -- internal notes (user ko nahi dikhte)

  -- Technical info (spam / debugging ke liye)
  ip_address   VARCHAR(64),
  user_agent   VARCHAR(300),
  created_at   TIMESTAMPTZ  NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ  NOT NULL DEFAULT now(),

  -- Galat values database level par bhi rok do
  CONSTRAINT inquiries_service_chk CHECK (service IN
    ('AI & automation','Software development','Product demo','Technology consulting','Other')),
  CONSTRAINT inquiries_product_chk CHECK (product IS NULL OR product IN
    -- ('clicknshare','net2school','kiddy-wallet')),   -- purana (Kiddy Wallet ke saath)
    ('clicknshare','net2school','school-management')), -- 'kiddy-wallet' commented out
  CONSTRAINT inquiries_budget_chk CHECK (budget IS NULL OR budget IN
    ('Exploring','Range agreed','Prefer to discuss')),
  CONSTRAINT inquiries_status_chk CHECK (status IN ('new','contacted','closed'))
);

CREATE INDEX IF NOT EXISTS inquiries_created_at_idx ON inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS inquiries_status_idx     ON inquiries (status);
CREATE INDEX IF NOT EXISTS inquiries_email_idx      ON inquiries (lower(email));

-- Purane (pehle se bane) database ke liye: product constraint ko update karo taaki
-- 'school-management' bhi save ho sake. Baar baar chalane par bhi safe hai.
ALTER TABLE inquiries DROP CONSTRAINT IF EXISTS inquiries_product_chk;
ALTER TABLE inquiries ADD CONSTRAINT inquiries_product_chk CHECK (product IS NULL OR product IN
  ('clicknshare','net2school','school-management'));
