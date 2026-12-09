-- LocalBankPDF Cloudflare D1 SQLite Schema
-- Zero raw PDF statement content is persisted unless the user explicitly opts into encrypted R2 export archiving.

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE,
  password_hash TEXT,
  password_salt TEXT,
  display_name TEXT NOT NULL DEFAULT 'Vault Member',
  is_guest INTEGER NOT NULL DEFAULT 0,
  credits INTEGER NOT NULL DEFAULT 10,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  token_hash TEXT UNIQUE NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS credit_ledger (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  delta INTEGER NOT NULL,
  balance_after INTEGER NOT NULL,
  reason TEXT NOT NULL,
  reference_id TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  pack_id TEXT NOT NULL,
  provider TEXT NOT NULL DEFAULT 'anyway',
  external_order_id TEXT UNIQUE,
  amount_cents INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  credits_granted INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  site_key TEXT NOT NULL DEFAULT 'localbankpdf',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS conversion_jobs (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  preset_slug TEXT NOT NULL DEFAULT 'bank-statement-pdf-to-excel',
  export_format TEXT NOT NULL,
  region_detected TEXT NOT NULL DEFAULT 'eu',
  row_count INTEGER NOT NULL DEFAULT 0,
  page_count INTEGER NOT NULL DEFAULT 1,
  reconciled INTEGER NOT NULL DEFAULT 1,
  discrepancy_cents INTEGER NOT NULL DEFAULT 0,
  credits_used INTEGER NOT NULL DEFAULT 0,
  r2_archive_key TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_ledger_user ON credit_ledger(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_jobs_user ON conversion_jobs(user_id, created_at);

-- Additional performance & reconciliation indexes
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);
CREATE INDEX IF NOT EXISTS idx_users_guest_created ON users(is_guest, created_at);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);
CREATE INDEX IF NOT EXISTS idx_orders_status_created ON orders(status, created_at);
CREATE INDEX IF NOT EXISTS idx_orders_external ON orders(external_order_id);

-- Anti-abuse signals, event audit log, and distributed API rate-limit buckets
CREATE TABLE IF NOT EXISTS user_signals (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  ip_hash TEXT,
  device_hash TEXT,
  trial_device_id TEXT,
  normalized_email TEXT,
  country TEXT,
  risk_score INTEGER NOT NULL DEFAULT 0,
  risk_level TEXT NOT NULL DEFAULT 'low',
  bonus_granted INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_user_signals_user_id ON user_signals(user_id);
CREATE INDEX IF NOT EXISTS idx_user_signals_ip_created ON user_signals(ip_hash, created_at);
CREATE INDEX IF NOT EXISTS idx_user_signals_device ON user_signals(device_hash);
CREATE INDEX IF NOT EXISTS idx_user_signals_trial_dev ON user_signals(trial_device_id);
CREATE INDEX IF NOT EXISTS idx_user_signals_norm_email ON user_signals(normalized_email);

CREATE TABLE IF NOT EXISTS abuse_events (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  ip_hash TEXT,
  device_hash TEXT,
  event_type TEXT NOT NULL,
  risk_score INTEGER NOT NULL DEFAULT 0,
  reasons_json TEXT NOT NULL DEFAULT '[]',
  action TEXT NOT NULL DEFAULT 'monitor',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_abuse_events_created ON abuse_events(created_at);
CREATE INDEX IF NOT EXISTS idx_abuse_events_ip_type ON abuse_events(ip_hash, event_type, created_at);

CREATE TABLE IF NOT EXISTS api_rate_limits (
  bucket_key TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_rate_limits_window ON api_rate_limits(window_start);
