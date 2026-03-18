import { requireOwnerSession } from '../../../../_shared/auth/owner';
import { getDatabase } from '../../../../_shared/db/database';
import { errorJson, json } from '../../../../_shared/responses/json';
import type { Env } from '../../../../_shared/types/env';

interface VisibilityBody {
  is_public?: boolean;
}

export const onRequestPatch: PagesFunction<Env> = async ({ request, env, params }) => {
  const session = await requireOwnerSession(request, env);

  if (session instanceof Response) {
    return session;
  }

  const entryId = params.id;

  if (!entryId) {
    return errorJson(400, 'Entry id is required.', 'missing_entry_id');
  }

  const body = (await request.json()) as VisibilityBody;

  await getDatabase(env)
    .prepare(
      `
        UPDATE entries
        SET is_public = ?
        WHERE id = ?
      `,
    )
    .bind(body.is_public ? 1 : 0, entryId)
    .run();

  return json({
    ok: true,
    managedBy: session.user.userId,
  });
};
