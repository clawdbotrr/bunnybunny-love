import { getSessionFromRequest, getAppStateForUser } from '../_shared/auth/session';
import { json } from '../_shared/responses/json';
import type { Env } from '../_shared/types/env';

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const session = await getSessionFromRequest(request, env);

  if (!session) {
    return json({
      ok: true,
      todayCheckedIn: false,
      totalEntries: 0,
      currentEdition: 'Demo',
      nextUnlock: 3,
    });
  }

  return json({
    ok: true,
    ...(await getAppStateForUser(env, session.user.userId)),
  });
};
