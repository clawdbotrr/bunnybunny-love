import { getSessionFromRequest } from '../../_shared/auth/session';
import { getDatabase } from '../../_shared/db/database';
import { parseDemoPayload } from '../../_shared/demo/validation';
import { errorJson, json } from '../../_shared/responses/json';
import { getShanghaiEntryDate } from '../../_shared/time/entryDate';
import type { Env } from '../../_shared/types/env';

interface DemoRequestBody {
  title?: string;
  demo_params_json?: unknown;
  linked_lyric_id?: string | null;
  entry_date?: string;
  theme_variant?: string;
  is_midnight?: boolean;
}

const createCoverSeed = (userId: string, entryDate: string) => `${userId.slice(0, 8)}-${entryDate.replaceAll('-', '')}-${crypto.randomUUID().slice(0, 8)}`;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const session = await getSessionFromRequest(request, env);

  if (!session) {
    return errorJson(401, 'Please unlock before saving.', 'session_required');
  }

  const body = (await request.json()) as DemoRequestBody;
  const demoPayload = parseDemoPayload(body.demo_params_json);

  if (demoPayload instanceof Response) {
    return demoPayload;
  }

  const entryDate = getShanghaiEntryDate(body.entry_date);

  if (!entryDate) {
    return errorJson(400, 'Entry date could not be parsed.', 'invalid_entry_date');
  }

  if (body.linked_lyric_id) {
    const linkedLyric = await getDatabase(env)
      .prepare(
        `
          SELECT id
          FROM entries
          WHERE id = ?
            AND entry_type = 'lyric'
            AND (${session.user.authRole === 'owner' ? '1 = 1' : 'user_id = ?'})
          LIMIT 1
        `,
      )
      .bind(...(session.user.authRole === 'owner' ? [body.linked_lyric_id] : [body.linked_lyric_id, session.user.userId]))
      .first<{ id: string }>();

    if (!linkedLyric) {
      return errorJson(403, 'Linked lyric is not available for this session.', 'invalid_linked_lyric');
    }
  }

  const title = body.title?.trim() || `demo bubble ${entryDate}`;
  const entryId = crypto.randomUUID();
  const coverSeed = createCoverSeed(session.user.userId, entryDate);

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
            is_midnight,
            linked_lyric_id
          )
          VALUES (?, ?, ?, 'demo', ?, NULL, ?, ?, ?, ?, ?)
        `,
      )
      .bind(
        entryId,
        session.user.userId,
        entryDate,
        title,
        JSON.stringify(demoPayload),
        coverSeed,
        body.theme_variant?.trim() || null,
        body.is_midnight ? 1 : 0,
        body.linked_lyric_id ?? null,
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
      entryType: 'demo',
      title,
      demoParamsJson: demoPayload,
      linkedLyricId: body.linked_lyric_id ?? null,
      coverSeed,
      themeVariant: body.theme_variant?.trim() || null,
      isMidnight: Boolean(body.is_midnight),
      createdAt: new Date().toISOString(),
    },
  });
};
