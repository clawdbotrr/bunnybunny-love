import { requireOwnerSession } from '../../../_shared/auth/owner';
import { getDatabase } from '../../../_shared/db/database';
import { errorJson, json } from '../../../_shared/responses/json';
import type { Env } from '../../../_shared/types/env';

export const onRequestDelete: PagesFunction<Env> = async ({ request, env, params }) => {
  const session = await requireOwnerSession(request, env);

  if (session instanceof Response) {
    return session;
  }

  const entryId = params.id;

  if (!entryId) {
    return errorJson(400, 'Entry id is required.', 'missing_entry_id');
  }

  await getDatabase(env).prepare('DELETE FROM entries WHERE id = ?').bind(entryId).run();

  return json({
    ok: true,
    managedBy: session.user.userId,
  });
};
