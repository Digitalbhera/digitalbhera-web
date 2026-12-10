-- Digital Bhera Cloudflare D1 Schema
-- Run once via Cloudflare Dashboard (D1 Console) or: npx wrangler d1 execute digitalbhera-db --remote --file=./schema.sql

CREATE TABLE IF NOT EXISTS cms_collections (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS enquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  message TEXT NOT NULL,
  source TEXT DEFAULT 'Website',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries(created_at DESC);

CREATE TABLE IF NOT EXISTS admin_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);