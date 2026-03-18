import { getSessionFromRequest } from '../../_shared/auth/session';
import { getDatabase } from '../../_shared/db/database';
import { errorJson, json } from '../../_shared/responses/json';
import { getShanghaiEntryDate } from '../../_shared/time/entryDate';
import type { Env } from '../../_shared/types/env';

interface LyricRequestBody {
  title?: string;
  lyric_text?: string;
  entry_date?: string;
  theme_variant?: string;
  is_midnight?: boolean;
}

const MIN_LYRIC_LENGTH = 1;
const MAX_LYRIC_LENGTH = 500;

const createCoverSeed = (userId: string, entryDate: string) => `${userId.slice(0, 8)}-${entryDate.replaceAll('-', '')}-${crypto.randomUUID().slice(0, 8)}`;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const session = await getSessionFromRequest(request, env);

  if (!session) {
    return errorJson(401, 'Please unlock before saving.', 'session_required');
  }

  if (session.user.authRole === 'guest') {
    return errorJson(403, 'Guests can preview, but cannot save.', 'guest_cannot_persist');
  }

  const body = (await request.json()) as LyricRequestBody;
  const lyricText = body.lyric_text?.trim() ?? '';

  if (lyricText.length < MIN_LYRIC_LENGTH || lyricText.length > MAX_LYRIC_LENGTH) {
    return errorJson(400, 'Lyric text length is out of range.', 'invalid_lyric_length');
  }

  const entryDate = getShanghaiEntryDate(body.entry_date);

  if (!entryDate) {
    return errorJson(400, 'Entry date could not be parsed.', 'invalid_entry_date');
  }

  const entryId = crypto.randomUUID();
  const coverSeed = createCoverSeed(session.user.userId, entryDate);
  const title = body.title?.trim() || null;
  const themeVariant = body.theme_variant?.trim() || null;

  try {
    await getDatabase(env)
      .prepare(
        `
          INSERT INTO entries (
            id,
            user_id,
            entry_date,
            entry_type,
            title,
            lyric_text,
            demo_params_json,
            cover_seed,
            theme_variant,
            is_midnight
          )
          VALUES (?, ?, ?, 'lyric', ?, ?, NULL, ?, ?, ?)
        `,
      )
      .bind(
        entryId,
        session.user.userId,
        entryDate,
        title,
        lyricText,
        coverSeed,
        themeVariant,
        body.is_midnight ? 1 : 0,
      )
      .run();
  } catch (error) {
    const message = error instanceof Error ? error.message : '';

    if (message.includes('UNIQUE constraint failed')) {
      return errorJson(409, 'Today already has a saved entry.', 'entry_already_exists');
    }

    throw error;
  }

  return json({
    ok: true,
    entry: {
      id: entryId,
      userId: session.user.userId,
      entryDate,
      entryType: 'lyric',
      title: title ?? 'lyric drop',
      lyricText,
      coverSeed,
      themeVariant,
      isMidnight: Boolean(body.is_midnight),
      createdAt: new Date().toISOString(),
    },
  });
};
