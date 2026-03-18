import { apiRequest } from './client';
import type { AuthRole, UserSummary } from '../../types/app';

interface UnlockResponse {
  ok: true;
  authRole: AuthRole;
  hasUnlocked: boolean;
  user: UserSummary;
}

interface SessionResponse {
  ok: true;
  authRole: AuthRole;
  hasUnlocked: boolean;
  user: UserSummary | null;
}

export const unlockRequest = (payload: { tag?: string; passcode?: string }) =>
  apiRequest<UnlockResponse>('/api/auth/unlock', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const getSessionRequest = () => apiRequest<SessionResponse>('/api/auth/session');

export const logoutRequest = () =>
  apiRequest<{ ok: true }>('/api/auth/logout', {
    method: 'POST',
    body: JSON.stringify({}),
  });
