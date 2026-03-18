import { sha256Hex } from '../../_shared/auth/hash';
import { requireOwnerSession } from '../../_shared/auth/owner';
import { getDatabase } from '../../_shared/db/database';
import { errorJson, json } from '../../_shared/responses/json';
import type { Env } from '../../_shared/types/env';

interface InviteCodeRow {
  id: string;
  label: string | null;
  role: 'member';
  is_active: number;
  created_at: string;
}

interface CreateInviteCodeBody {
  label?: string;
}

const createReadableCode = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  const suffix = Array.from(bytes)
    .map((value) => value.toString(16).padStart(2, '0'))
    .join('');

  return `bunny-${suffix}`;
};

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const session = await requireOwnerSession(request, env);

  if (session instanceof Response) {
    return session;
  }

  const result = await getDatabase(env)
    .prepare(
      `
        SELECT invite_codes.id, users.label, invite_codes.role, invite_codes.is_active, invite_codes.created_at
        FROM invite_codes
        INNER JOIN users ON users.id = invite_codes.user_id
        WHERE invite_codes.role = 'member'
        ORDER BY invite_codes.created_at DESC
      `,
    )
    .all<InviteCodeRow>();

  return json({
    ok: true,
    items: (result.results ?? []).map((item) => ({
      ...item,
      is_active: item.is_active === 1,
    })),
    managedBy: session.user.userId,
  });
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const session = await requireOwnerSession(request, env);

  if (session instanceof Response) {
    return session;
  }

  const body = (await request.json()) as CreateInviteCodeBody;
  const userId = `usr_member_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`;
  const inviteCodeId = `code_member_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`;
  const rawCode = createReadableCode();
  const codeHash = await sha256Hex(rawCode);
  const label = body.label?.trim() || null;

  await getDatabase(env).batch([
    getDatabase(env)
      .prepare(
        `
          INSERT INTO users (id, role, label)
          VALUES (?, 'member', ?)
        `,
      )
      .bind(userId, label),
    getDatabase(env)
      .prepare(
        `
          INSERT INTO invite_codes (id, code_hash, role, user_id)
          VALUES (?, ?, 'member', ?)
        `,
      )
      .bind(inviteCodeId, codeHash, userId),
  ]);

  return json({
    ok: true,
    rawCode,
    item: {
      id: inviteCodeId,
      label,
      role: 'member',
      is_active: true,
      created_at: new Date().toISOString(),
    },
    managedBy: session.user.userId,
  });
};
