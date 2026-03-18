ALTER TABLE entries ADD COLUMN is_public INTEGER NOT NULL DEFAULT 0 CHECK (is_public IN (0, 1));

CREATE INDEX IF NOT EXISTS idx_entries_is_public ON entries(is_public, created_at DESC);
