import { requireOwnerSession } from '../../../_shared/auth/owner';
import { getDatabase } from '../../../_shared/db/database';
import { errorJson, json } from '../../../_shared/responses/json';
import type { Env } from '../../../_shared/types/env';

interface InviteCodePatchBody {
  is_active?: boolean;
}

export const onRequestPatch: PagesFunction<Env> = async ({ request, env, params }) => {
  const session = await requireOwnerSession(request, env);

  if (session instanceof Response) {
    return session;
  }

  const inviteCodeId = params.id;

  if (!inviteCodeId) {
    return errorJson(400, 'Invite code id is required.', 'missing_invite_code_id');
  }

  const body = (await request.json()) as InviteCodePatchBody;

  if (typeof body.is_active !== 'boolean') {
    return errorJson(400, 'Invite code state is required.', 'missing_invite_code_state');
  }

  await getDatabase(env)
    .prepare(
      `
        UPDATE invite_codes
        SET is_active = ?
        WHERE id = ?
          AND role = 'member'
      `,
    )
    .bind(body.is_active ? 1 : 0, inviteCodeId)
    .run();

  return json({
    ok: true,
    managedBy: session.user.userId,
  });
};
