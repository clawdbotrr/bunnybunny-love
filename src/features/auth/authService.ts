import { getSessionRequest, logoutRequest, unlockRequest } from '../../lib/api/auth';
import type { AuthRole, UnlockMethod, UserSummary } from '../../types/app';

interface UnlockPayload {
  tag?: string;
  passcode?: string;
}

export interface UnlockResult {
  authRole: AuthRole;
  hasUnlocked: boolean;
  unlockMethod: Exclude<UnlockMethod, null>;
  user: UserSummary | null;
}

export const unlockWithGateway = async ({ tag, passcode }: UnlockPayload): Promise<UnlockResult | null> => {
  const sourceValue = tag ?? passcode;

  if (!sourceValue) {
    return null;
  }

  const response = await unlockRequest({ tag, passcode });

  return {
    authRole: response.authRole,
    hasUnlocked: response.hasUnlocked,
    unlockMethod: tag ? 'magic-link' : 'passcode',
    user: response.user,
  };
};

export const readSessionFromGateway = async () => {
  const response = await getSessionRequest();

  return {
    authRole: response.authRole,
    hasUnlocked: response.hasUnlocked,
    user: response.user,
  };
};

export const logoutFromGateway = async () => {
  await logoutRequest();
};
