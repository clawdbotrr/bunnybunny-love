import { useCallback } from 'react';
import { useAppStore } from '../../store/useAppStore';
import type { EntryType } from '../../types/app';
import { systemCopy, whisperCopy } from '../../content';
import { clearStoredAuthShell, writeStoredAuthShell } from './authStorage';
import { logoutFromGateway, unlockWithGateway } from './authService';

export function useAuthActions() {
  const setAuthRole = useAppStore((state) => state.setAuthRole);
  const setSessionState = useAppStore((state) => state.setSessionState);
  const setSessionChecking = useAppStore((state) => state.setSessionChecking);
  const clearSessionState = useAppStore((state) => state.clearSessionState);
  const setGuestPlayPreview = useAppStore((state) => state.setGuestPlayPreview);
  const pushFeedback = useAppStore((state) => state.pushFeedback);

  const unlock = useCallback(
    async ({ tag, passcode }: { tag?: string; passcode?: string }) => {
      setSessionChecking(true);

      try {
        const result = await unlockWithGateway({ tag, passcode });

        if (!result) {
          return null;
        }

        setAuthRole(result.authRole, result.unlockMethod);
        setSessionState({ hasUnlocked: result.hasUnlocked, user: result.user });
        writeStoredAuthShell(result.authRole, result.unlockMethod);
        pushFeedback({
          message: systemCopy.feedback.unlockSuccess,
          tone: 'success',
        });

        return result;
      } catch (error) {
        pushFeedback({
          message: systemCopy.feedback.unlockFailed,
          tone: 'error',
        });
        throw error;
      } finally {
        setSessionChecking(false);
      }
    },
    [pushFeedback, setAuthRole, setSessionChecking, setSessionState],
  );

  const signOut = useCallback(async () => {
    try {
      await logoutFromGateway();
    } finally {
      clearStoredAuthShell();
      clearSessionState();
    }
  }, [clearSessionState]);

  const previewGuestSave = useCallback(
    (entryType: EntryType) => {
      setGuestPlayPreview({
        entryType,
        message: `${whisperCopy.guestPlayedMessage} ${systemCopy.status.demoOnly}`,
        createdAt: Date.now(),
      });
    },
    [setGuestPlayPreview],
  );

  return {
    unlock,
    signOut,
    previewGuestSave,
  };
}
