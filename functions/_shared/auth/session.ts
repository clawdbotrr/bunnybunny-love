import { getDatabase } from '../db/database';
import { getShanghaiEntryDate } from '../time/entryDate';
import type { AppStatePayload, Env, SessionContext, SessionUser } from '../types/env';
import { getSessionCookieName, readCookie } from './cookies';
import { createOpaqueToken, sha256Hex } from './hash';

const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const EDITION_LABELS = ['Demo', 'Single', 'EP', 'Mini Album', 'Deluxe Ver.', 'Midnight Ver.', 'Collector Ver.', 'Anniversary Ver.'];
const UNLOCK_COUNTS = [3, 10, 30, 100, 200, 300, 365];

interface SessionRow {
  session_id: string;
  expires_at: string;
  user_id: string;
  role: 'member' | 'owner';
  label: string | null;
}

const getEditionLabel = (totalEntries: number) => {
  if (totalEntries >= 365) {
    return EDITION_LABELS[7];
  }
  if (totalEntries >= 300) {
    return EDITION_LABELS[6];
  }
  if (totalEntries >= 200) {
    return EDITION_LABELS[5];
  }
  if (totalEntries >= 100) {
    return EDITION_LABELS[4];
  }
  if (totalEntries >= 30) {
    return EDITION_LABELS[3];
  }
  if (totalEntries >= 10) {
    return EDITION_LABELS[2];
  }
  if (totalEntries >= 3) {
    return EDITION_LABELS[1];
  }

  return EDITION_LABELS[0];
};

export const createSession = async (env: Env, user: SessionUser) => {
  const token = createOpaqueToken();
  const tokenHash = await sha256Hex(token);
  const sessionId = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS).toISOString();

  await getDatabase(env)
    .prepare(
      `
        INSERT INTO sessions (id, user_id, session_token_hash, expires_at)
        VALUES (?, ?, ?, ?)
      `,
    )
    .bind(sessionId, user.userId, tokenHash, expiresAt)
    .run();

  return { sessionId, token, expiresAt };
};

export const getSessionFromRequest = async (request: Request, env: Env): Promise<SessionContext | null> => {
  const token = readCookie(request, getSessionCookieName());

  if (!token) {
    return null;
  }

  const tokenHash = await sha256Hex(token);
  const row = await getDatabase(env)
    .prepare(
      `
        SELECT
          sessions.id AS session_id,
          sessions.expires_at AS expires_at,
          users.id AS user_id,
          users.role AS role,
          users.label AS label
        FROM sessions
        INNER JOIN users ON users.id = sessions.user_id
        WHERE sessions.session_token_hash = ?
          AND sessions.expires_at > CURRENT_TIMESTAMP
          AND users.is_active = 1
        LIMIT 1
      `,
    )
    .bind(tokenHash)
    .first<SessionRow>();

  if (!row) {
    return null;
  }

  return {
    sessionId: row.session_id,
    token,
    expiresAt: row.expires_at,
    user: {
      userId: row.user_id,
      authRole: row.role,
      label: row.label,
    },
  };
};

export const deleteSession = async (env: Env, token: string) => {
  const tokenHash = await sha256Hex(token);

  await getDatabase(env).prepare('DELETE FROM sessions WHERE session_token_hash = ?').bind(tokenHash).run();
};

export const getAppStateForUser = async (env: Env, userId: string): Promise<AppStatePayload> => {
  const todayEntryDate = getShanghaiEntryDate();
  const stateRow = await getDatabase(env)
    .prepare(
      `
        SELECT
          COUNT(*) AS total_entries,
          MAX(CASE WHEN entry_date = ? THEN 1 ELSE 0 END) AS today_checked_in
        FROM entries
        WHERE user_id = ?
      `,
    )
    .bind(todayEntryDate, userId)
    .first<{ total_entries: number | string; today_checked_in: number | string }>();

  const totalEntries = Number(stateRow?.total_entries ?? 0);
  const todayCheckedIn = Number(stateRow?.today_checked_in ?? 0) > 0;
  const nextUnlock = UNLOCK_COUNTS.find((count) => count > totalEntries) ?? null;

  return {
    todayCheckedIn,
    totalEntries,
    currentEdition: getEditionLabel(totalEntries),
    nextUnlock,
  };
};
