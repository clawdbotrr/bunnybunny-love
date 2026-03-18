import { create } from 'zustand';
import type { AppSnapshot, AppState, AuthRole, SessionState, UnlockMethod } from '../types/app';

const getCanPersistEntries = (authRole: AuthRole) => authRole === 'member' || authRole === 'owner';

const buildSessionSnapshot = (authRole: AuthRole, unlockMethod: UnlockMethod): SessionState => ({
  authRole,
  hasUnlocked: authRole !== 'guest',
  isSessionChecking: false,
  unlockMethod,
  user: null,
});

const createInitialState = (): AppSnapshot => ({
  themeMode: 'day',
  authRole: 'guest',
  hasUnlocked: false,
  isSessionChecking: false,
  unlockMethod: null,
  user: null,
  canPersistEntries: false,
  todayCheckedIn: false,
  totalEntries: 0,
  currentEdition: 'day-edition',
  nextUnlock: 3,
  giftCards: [],
  guestPlayPreview: null,
  archiveRecords: [],
  feedbackItems: [],
});

export const useAppStore = create<AppState>((set) => ({
  ...createInitialState(),
  setThemeMode: (themeMode) => set({ themeMode }),
  setSessionState: (sessionState) =>
    set((state) => {
      const nextRole = sessionState.authRole ?? state.authRole;
      const nextUnlockMethod = sessionState.unlockMethod ?? state.unlockMethod;
      const nextHasUnlocked = sessionState.hasUnlocked ?? nextRole !== 'guest';

      return {
        ...sessionState,
        authRole: nextRole,
        unlockMethod: nextUnlockMethod,
        hasUnlocked: nextHasUnlocked,
        user: sessionState.user ?? state.user,
        canPersistEntries: getCanPersistEntries(nextRole),
      };
    }),
  setAuthRole: (authRole, unlockMethod = null) =>
    set({
      ...buildSessionSnapshot(authRole, unlockMethod),
      canPersistEntries: getCanPersistEntries(authRole),
    }),
  setSessionChecking: (isSessionChecking) => set({ isSessionChecking }),
  clearSessionState: () =>
    set({
      ...buildSessionSnapshot('guest', null),
      canPersistEntries: false,
      guestPlayPreview: null,
    }),
  setTodayCheckedIn: (todayCheckedIn) => set({ todayCheckedIn }),
  setTotalEntries: (totalEntries) => set({ totalEntries }),
  setCurrentEdition: (currentEdition) => set({ currentEdition }),
  setNextUnlock: (nextUnlock) => set({ nextUnlock }),
  setGiftCards: (giftCards) => set({ giftCards }),
  setGuestPlayPreview: (guestPlayPreview) => set({ guestPlayPreview }),
  setArchiveRecords: (archiveRecords) => set({ archiveRecords }),
  pushFeedback: (feedback) =>
    set((state) => ({
      feedbackItems: [
        ...state.feedbackItems,
        {
          id: crypto.randomUUID(),
          ...feedback,
        },
      ].slice(-4),
    })),
  dismissFeedback: (id) =>
    set((state) => ({
      feedbackItems: state.feedbackItems.filter((item) => item.id !== id),
    })),
  applyServerState: (state) => set(state),
  resetAppState: () => set(createInitialState()),
}));
