export type AuthRole = 'guest' | 'member' | 'owner';

export type ThemeMode = 'day' | 'midnight';

export type EntryType = 'lyric' | 'demo';
export type FeedbackTone = 'success' | 'error' | 'info';
export type ArchiveSource = 'public-records' | 'seed-showcase' | 'member-library' | 'owner-library';

export type EditionStage = string;
export type UnlockMethod = 'magic-link' | 'passcode' | null;

export interface GiftCard {
  id: string;
  title: string;
  unlockAt: number;
  unlocked: boolean;
}

export interface GuestPlayPreview {
  entryType: EntryType;
  message: string;
  createdAt: number;
}

export interface ArchiveRecord {
  id: string;
  title: string;
  note: string;
  entryType: 'lyric' | 'demo';
  visibility: 'public' | 'private';
  createdAt: string;
  coverSeed?: string | null;
  demoParamsJson?: string | null;
  linkedLyricId?: string | null;
  isPublic?: boolean;
}

export interface AppFeedback {
  id: string;
  message: string;
  tone: FeedbackTone;
}

export interface UserSummary {
  id: string;
  label: string | null;
}

export interface LyricEntrySummary {
  id: string;
  userId: string;
  entryDate: string;
  entryType: 'lyric';
  title: string;
  lyricText: string;
  coverSeed: string;
  themeVariant: string | null;
  isMidnight: boolean;
  createdAt: string;
}

export interface DemoEntrySummary {
  id: string;
  userId: string;
  entryDate: string;
  entryType: 'demo';
  title: string;
  demoParamsJson: unknown;
  linkedLyricId: string | null;
  coverSeed: string;
  themeVariant: string | null;
  isMidnight: boolean;
  createdAt: string;
}

export interface SessionState {
  authRole: AuthRole;
  hasUnlocked: boolean;
  isSessionChecking: boolean;
  unlockMethod: UnlockMethod;
  user: UserSummary | null;
}

export interface AppSnapshot {
  themeMode: ThemeMode;
  authRole: AuthRole;
  hasUnlocked: boolean;
  isSessionChecking: boolean;
  unlockMethod: UnlockMethod;
  user: UserSummary | null;
  canPersistEntries: boolean;
  todayCheckedIn: boolean;
  totalEntries: number;
  currentEdition: EditionStage;
  nextUnlock: number | null;
  giftCards: GiftCard[];
  guestPlayPreview: GuestPlayPreview | null;
  archiveRecords: ArchiveRecord[];
  feedbackItems: AppFeedback[];
}

export interface AppState extends AppSnapshot {
  setThemeMode: (themeMode: ThemeMode) => void;
  setSessionState: (sessionState: Partial<SessionState>) => void;
  setAuthRole: (authRole: AuthRole, unlockMethod?: UnlockMethod) => void;
  setSessionChecking: (isSessionChecking: boolean) => void;
  clearSessionState: () => void;
  setTodayCheckedIn: (todayCheckedIn: boolean) => void;
  setTotalEntries: (totalEntries: number) => void;
  setCurrentEdition: (currentEdition: EditionStage) => void;
  setNextUnlock: (nextUnlock: number | null) => void;
  setGiftCards: (giftCards: GiftCard[]) => void;
  setGuestPlayPreview: (guestPlayPreview: GuestPlayPreview | null) => void;
  setArchiveRecords: (archiveRecords: ArchiveRecord[]) => void;
  pushFeedback: (feedback: Omit<AppFeedback, 'id'>) => void;
  dismissFeedback: (id: string) => void;
  applyServerState: (state: Pick<AppSnapshot, 'todayCheckedIn' | 'totalEntries' | 'currentEdition' | 'nextUnlock'>) => void;
  resetAppState: () => void;
}
