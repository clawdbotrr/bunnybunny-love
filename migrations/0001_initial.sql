CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  role TEXT NOT NULL CHECK (role IN ('member', 'owner')),
  label TEXT,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS invite_codes (
  id TEXT PRIMARY KEY,
  code_hash TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL CHECK (role IN ('member', 'owner')),
  user_id TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  session_token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS entries (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  entry_date TEXT NOT NULL,
  entry_type TEXT NOT NULL CHECK (entry_type IN ('lyric', 'demo')),
  title TEXT,
  lyric_text TEXT,
  demo_params_json TEXT,
  cover_seed TEXT NOT NULL,
  theme_variant TEXT,
  is_midnight INTEGER NOT NULL DEFAULT 0 CHECK (is_midnight IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  UNIQUE(user_id, entry_date)
);

CREATE TABLE IF NOT EXISTS gift_cards (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  unlock_count INTEGER NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('draft', 'published')),
  cover_style TEXT,
  content_type TEXT,
  content_text TEXT,
  content_url TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_invite_codes_user_id ON invite_codes(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_entries_user_id_created_at ON entries(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_entries_entry_type ON entries(entry_type);

INSERT OR IGNORE INTO gift_cards (id, title, unlock_count, status, cover_style, content_type, content_text, content_url) VALUES
  ('gift_01', 'gift 01', 3, 'draft', 'ribbon', 'text', 'placeholder', ''),
  ('gift_02', 'gift 02', 10, 'published', 'sticker', 'text', 'placeholder', ''),
  ('gift_03', 'gift 03', 30, 'draft', 'paper', 'text', 'placeholder', ''),
  ('gift_04', 'gift 04', 100, 'published', 'sparkle', 'text', 'placeholder', '');
