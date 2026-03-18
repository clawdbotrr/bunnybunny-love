ALTER TABLE entries ADD COLUMN linked_lyric_id TEXT REFERENCES entries(id);

CREATE INDEX IF NOT EXISTS idx_entries_linked_lyric_id ON entries(linked_lyric_id);
