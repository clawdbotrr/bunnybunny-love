import { getSessionFromRequest } from '../../_shared/auth/session';
import { json } from '../../_shared/responses/json';
import type { Env } from '../../_shared/types/env';

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const session = await getSessionFromRequest(request, env);

  if (!session) {
    return json({
      ok: true,
      authRole: 'guest',
      hasUnlocked: false,
      user: null,
    });
  }

  return json({
    ok: true,
    authRole: session.user.authRole,
    hasUnlocked: true,
    user: {
      id: session.user.userId,
      label: session.user.label,
    },
  });
};
