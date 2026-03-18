import { useEffect } from 'react';
import { systemCopy } from '../../content';
import { useAppStore } from '../../store/useAppStore';
import { getStateRequest } from '../../lib/api/state';
import { readStoredAuthShell } from './authStorage';
import { readSessionFromGateway } from './authService';
import { clearStoredAuthShell } from './authStorage';
import { useAuthActions } from './useAuthActions';

const AUTH_TAG_PARAM = 'tag';

export function useAuthBootstrap() {
  const setSessionState = useAppStore((state) => state.setSessionState);
  const setSessionChecking = useAppStore((state) => state.setSessionChecking);
  const applyServerState = useAppStore((state) => state.applyServerState);
  const clearSessionState = useAppStore((state) => state.clearSessionState);
  const pushFeedback = useAppStore((state) => state.pushFeedback);
  const { unlock } = useAuthActions();

  useEffect(() => {
    const bootstrap = async () => {
      setSessionChecking(true);

      try {
        const stored = readStoredAuthShell();

        if (stored) {
          setSessionState({
            authRole: stored.authRole,
            unlockMethod: stored.unlockMethod,
            hasUnlocked: stored.authRole !== 'guest',
          });
        }

        const currentUrl = new URL(window.location.href);
        const tag = currentUrl.searchParams.get(AUTH_TAG_PARAM);

        if (tag) {
          try {
            await unlock({ tag });
          } catch {
            // Invalid tags should not block the rest of session bootstrap.
          }

          currentUrl.searchParams.delete(AUTH_TAG_PARAM);
          window.history.replaceState({}, document.title, `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`);
        }

        try {
          const session = await readSessionFromGateway();

          if (stored && !session.hasUnlocked) {
            clearStoredAuthShell();
            pushFeedback({
              message: systemCopy.feedback.sessionExpired,
              tone: 'info',
            });
          }

          setSessionState({
            authRole: session.authRole,
            hasUnlocked: session.hasUnlocked,
            user: session.user,
            unlockMethod: session.hasUnlocked ? stored?.unlockMethod ?? null : null,
          });
        } catch {
          clearStoredAuthShell();
          clearSessionState();
          pushFeedback({
            message: systemCopy.feedback.sessionRefreshFailed,
            tone: 'error',
          });
        }

        try {
          const state = await getStateRequest();
          applyServerState({
            todayCheckedIn: state.todayCheckedIn,
            totalEntries: state.totalEntries,
            currentEdition: state.currentEdition,
            nextUnlock: state.nextUnlock,
          });
        } catch {
          pushFeedback({
            message: systemCopy.feedback.stateLoadFailed,
            tone: 'error',
          });
        }
      } finally {
        setSessionChecking(false);
      }
    };

    void bootstrap();
  }, [applyServerState, clearSessionState, pushFeedback, setSessionChecking, setSessionState, unlock]);
}
