import { clearSessionCookie } from '../../_shared/auth/cookies';
import { deleteSession, getSessionFromRequest } from '../../_shared/auth/session';
import { json } from '../../_shared/responses/json';
import type { Env } from '../../_shared/types/env';

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const session = await getSessionFromRequest(request, env);

  if (session) {
    await deleteSession(env, session.token);
  }

  return json(
    {
      ok: true,
    },
    {
      headers: {
        'Set-Cookie': clearSessionCookie(),
      },
    },
  );
};
