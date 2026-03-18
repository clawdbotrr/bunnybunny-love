INSERT OR IGNORE INTO users (id, role, label) VALUES
  ('usr_owner', 'owner', 'owner'),
  ('usr_member_strawberry', 'member', 'strawberry'),
  ('usr_member_macaroon', 'member', 'macaroon'),
  ('usr_member_ribbon', 'member', 'ribbon');

INSERT OR IGNORE INTO invite_codes (id, code_hash, role, user_id) VALUES
  ('code_owner_bunny', 'b927b4f87c2952ffe39d6f85afc6d2e6decd2f0b5f5a80b62efd5acd9fc2add8', 'owner', 'usr_owner'),
  ('code_member_strawberry', 'ca2e7fd35acb666bbee5a2ab08532dbc756c12b95a644b44c7538a9bd5d8e320', 'member', 'usr_member_strawberry'),
  ('code_member_macaroon', '1c71093d4cc75fd201856c48bbff7b861b08a9b3964c460d0ac92ccc9d553360', 'member', 'usr_member_macaroon'),
  ('code_member_ribbon', '31ee434227ce574f7a6fe35f5d28205d10af370bd95496ed0f5a3e30c1f138f7', 'member', 'usr_member_ribbon');
