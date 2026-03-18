import type { AuthRole, UnlockMethod } from '../../types/app';

const AUTH_STORAGE_KEY = 'bunnybunny-love-auth-shell';
const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000;

interface StoredAuthShell {
  authRole: AuthRole;
  unlockMethod: UnlockMethod;
  expiresAt: number;
}

export const readStoredAuthShell = (): StoredAuthShell | null => {
  if (typeof window === 'undefined') {
    return null;
  }

  const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);

  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as StoredAuthShell;

    if (parsed.expiresAt <= Date.now()) {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }

    return parsed;
  } catch {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
};

export const writeStoredAuthShell = (authRole: AuthRole, unlockMethod: UnlockMethod) => {
  if (typeof window === 'undefined') {
    return;
  }

  // This storage only preserves front-end experience after refresh.
  // Real authority must later come from a server-issued session cookie.
  if (authRole === 'guest') {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    return;
  }

  const payload: StoredAuthShell = {
    authRole,
    unlockMethod,
    expiresAt: Date.now() + SESSION_DURATION_MS,
  };

  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(payload));
};

export const clearStoredAuthShell = () => {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(AUTH_STORAGE_KEY);
};
