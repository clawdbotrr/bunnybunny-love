import { createSessionCookie } from '../../_shared/auth/cookies';
import { validateInviteCode } from '../../_shared/auth/passcodes';
import { createSession } from '../../_shared/auth/session';
import { errorJson, json } from '../../_shared/responses/json';
import type { Env } from '../../_shared/types/env';

interface UnlockRequestBody {
  tag?: string;
  passcode?: string;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const body = (await request.json()) as UnlockRequestBody;
  const rawCode = body.tag ?? body.passcode;

  if (!rawCode) {
    return errorJson(400, 'Missing unlock code.', 'missing_unlock_code');
  }

  const user = await validateInviteCode(env, rawCode);

  if (!user) {
    return errorJson(401, 'Unlock code was not recognized.', 'invalid_unlock_code');
  }

  const session = await createSession(env, user);

  return json(
    {
      ok: true,
      authRole: user.authRole,
      hasUnlocked: true,
      user: {
        id: user.userId,
        label: user.label,
      },
    },
    {
      headers: {
        'Set-Cookie': createSessionCookie(session.token, session.expiresAt),
      },
    },
  );
};
