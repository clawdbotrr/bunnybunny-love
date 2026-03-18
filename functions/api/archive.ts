import { getSessionFromRequest } from '../_shared/auth/session';
import { getDatabase } from '../_shared/db/database';
import { json } from '../_shared/responses/json';
import type { ArchiveRecord, Env } from '../_shared/types/env';

const guestArchiveSeeds: ArchiveRecord[] = [
  {
    id: 'public-lyric-01',
    title: 'lyric drop',
    note: 'a blank tape waiting',
    entryType: 'lyric',
    visibility: 'public',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'public-lyric-02',
    title: 'lyric drop',
    note: 'liner notes',
    entryType: 'lyric',
    visibility: 'public',
    createdAt: new Date().toISOString(),
  },
];

interface EntryRow {
  id: string;
  title: string | null;
  lyric_text: string | null;
  demo_params_json: string | null;
  cover_seed: string | null;
  linked_lyric_id: string | null;
  entry_type: 'lyric' | 'demo';
  created_at: string;
  is_public: number;
}

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const session = await getSessionFromRequest(request, env);

  if (!session) {
    const publicResult = await getDatabase(env)
      .prepare(
        `
          SELECT id, title, lyric_text, demo_params_json, cover_seed, linked_lyric_id, entry_type, created_at, is_public
          FROM entries
          WHERE is_public = 1
          ORDER BY created_at DESC
          LIMIT 12
        `,
      )
      .all<EntryRow>();

    const publicItems: ArchiveRecord[] = (publicResult.results ?? []).map((row) => ({
      id: row.id,
      title: row.title ?? (row.entry_type === 'demo' ? 'demo bubble' : 'lyric drop'),
      note: row.entry_type === 'demo' ? 'demo bubble' : row.lyric_text?.slice(0, 80) ?? '',
      entryType: row.entry_type,
      visibility: 'public',
      createdAt: row.created_at,
      coverSeed: row.cover_seed,
      demoParamsJson: row.demo_params_json,
      linkedLyricId: row.linked_lyric_id,
      isPublic: row.is_public === 1,
    }));

    return json({
      ok: true,
      items: publicItems.length > 0 ? publicItems : guestArchiveSeeds,
      visibility: 'guest',
      source: publicItems.length > 0 ? 'public-records' : 'seed-showcase',
    });
  }

  const statement =
    session.user.authRole === 'owner'
      ? getDatabase(env).prepare(
          `
            SELECT id, title, lyric_text, demo_params_json, cover_seed, linked_lyric_id, entry_type, created_at, is_public
            FROM entries
            WHERE entry_type IN ('lyric', 'demo')
            ORDER BY created_at DESC
            LIMIT 24
          `,
        )
      : getDatabase(env)
          .prepare(
            `
              SELECT id, title, lyric_text, demo_params_json, cover_seed, linked_lyric_id, entry_type, created_at, is_public
              FROM entries
              WHERE user_id = ?
                AND entry_type IN ('lyric', 'demo')
              ORDER BY created_at DESC
              LIMIT 24
            `,
          )
          .bind(session.user.userId);

  const result = await statement.all<EntryRow>();
  const items: ArchiveRecord[] = (result.results ?? []).map((row) => ({
    id: row.id,
    title: row.title ?? (row.entry_type === 'demo' ? 'demo bubble' : 'lyric drop'),
    note:
      row.entry_type === 'demo'
        ? 'demo bubble'
        : row.lyric_text?.slice(0, 80) ?? '',
    entryType: row.entry_type,
    visibility: row.is_public === 1 ? 'public' : 'private',
    createdAt: row.created_at,
    coverSeed: row.cover_seed,
    demoParamsJson: row.demo_params_json,
    linkedLyricId: row.linked_lyric_id,
    isPublic: row.is_public === 1,
  }));

  return json({
    ok: true,
    items,
    visibility: session.user.authRole,
    source: session.user.authRole === 'owner' ? 'owner-library' : 'member-library',
  });
};
