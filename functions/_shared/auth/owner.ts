import { errorJson } from '../responses/json';
import { getSessionFromRequest } from './session';
import type { Env, SessionContext } from '../types/env';

export const requireOwnerSession = async (request: Request, env: Env): Promise<SessionContext | Response> => {
  const session = await getSessionFromRequest(request, env);

  if (!session) {
    return errorJson(401, 'Please unlock before managing content.', 'session_required');
  }

  if (session.user.authRole !== 'owner') {
    return errorJson(403, 'Owner access is required.', 'owner_required');
  }

  return session;
};
