import { getDatabase } from '../db/database';
import { sha256Hex } from './hash';
import type { Env, SessionUser } from '../types/env';

interface InviteCodeRow {
  user_id: string;
  role: 'member' | 'owner';
  label: string | null;
}

export const validateInviteCode = async (env: Env, rawCode: string): Promise<SessionUser | null> => {
  const codeHash = await sha256Hex(rawCode.trim().toLowerCase());

  const row = await getDatabase(env)
    .prepare(
      `
        SELECT users.id AS user_id, users.role AS role, users.label AS label
        FROM invite_codes
        INNER JOIN users ON users.id = invite_codes.user_id
        WHERE invite_codes.code_hash = ?
          AND invite_codes.is_active = 1
          AND users.is_active = 1
          AND (invite_codes.expires_at IS NULL OR invite_codes.expires_at > CURRENT_TIMESTAMP)
        LIMIT 1
      `,
    )
    .bind(codeHash)
    .first<InviteCodeRow>();

  if (!row) {
    return null;
  }

  return {
    userId: row.user_id,
    authRole: row.role,
    label: row.label,
  };
};
