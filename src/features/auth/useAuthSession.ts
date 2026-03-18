import { useMemo } from 'react';
import { useAppStore } from '../../store/useAppStore';

export function useAuthSession() {
  const authRole = useAppStore((state) => state.authRole);
  const hasUnlocked = useAppStore((state) => state.hasUnlocked);
  const isSessionChecking = useAppStore((state) => state.isSessionChecking);
  const unlockMethod = useAppStore((state) => state.unlockMethod);
  const canPersistEntries = useAppStore((state) => state.canPersistEntries);
  const guestPlayPreview = useAppStore((state) => state.guestPlayPreview);
  const user = useAppStore((state) => state.user);

  return useMemo(
    () => ({
      authRole,
      hasUnlocked,
      isSessionChecking,
      unlockMethod,
      canPersistEntries,
      guestPlayPreview,
      user,
      isGuest: authRole === 'guest',
      isMember: authRole === 'member',
      isOwner: authRole === 'owner',
    }),
    [authRole, canPersistEntries, guestPlayPreview, hasUnlocked, isSessionChecking, unlockMethod, user],
  );
}
