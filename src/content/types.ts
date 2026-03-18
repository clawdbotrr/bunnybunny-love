import type { EntryType } from '../types/app';
import type { AuthRole } from '../types/app';

export interface SiteCopy {
  logoText: string;
  homePrimaryAction: {
    day: string;
    midnight: string;
  };
  homeModeLabel: {
    day: string;
    midnight: string;
  };
  homeDescription: {
    day: string;
    midnight: string;
  };
  homeNotes: {
    guestTitle: string;
    guestBody: string;
    memberTitle: string;
    memberBody: string;
    ownerTitle: string;
    ownerBody: string;
    dayTitle: string;
    dayBody: string;
    midnightTitle: string;
    midnightBody: string;
    magicLinkArrival: string;
    passcodeArrival: string;
    signOutLabel: string;
  };
  globalHints: {
    softPrompt: string;
    visitorMode: string;
  };
  roleStatus: Record<AuthRole, string>;
}

export interface NavigationItemCopy {
  label: string;
  to: string;
}

export interface NavigationCopy {
  logoLabel: string;
  items: NavigationItemCopy[];
}

export interface WhisperEntryCardCopy {
  entryType: EntryType;
  title: string;
  description: string;
  actionLabel: string;
  state: 'open' | 'locked';
}

export interface WhisperCopy {
  eyebrow: string;
  title: string;
  description: string;
  inputPrompt: string;
  entryCards: WhisperEntryCardCopy[];
  lockedMessage: string;
  guestPlayedMessage: string;
  roleMode: {
    guest: string;
    member: string;
    owner: string;
  };
  previewTitle: string;
  titleInputLabel: string;
  lyricInputLabel: string;
  saveSuccess: string;
  saveAlreadyDone: string;
  saveFailed: string;
  touchReady: string;
  cameraReady: string;
  demoLabel: string;
  modeLabel: string;
  presetLabel: string;
  scaleLabel: string;
  linkedLyricFieldLabel: string;
  noLinkedLyric: string;
  touchModeLabel: string;
  cameraModeLabel: string;
  cameraLoading: string;
  wakeSynthLabel: string;
  wakeSynthReady: string;
  cameraStarting: string;
  cameraLive: string;
  cameraError: string;
  pinchReady: string;
  recordLabel: string;
  playLabel: string;
  stopLabel: string;
  cameraGestureReady: string;
  cameraLazyReady: string;
}

export interface AfterglowCopy {
  eyebrow: string;
  title: string;
  description: string;
  emptyState: string;
  playDemo: string;
  stopDemo: string;
  linerNotes: string;
  latestLabel: string;
  emptyHint: string;
  lyricTypeLabel: string;
  demoTypeLabel: string;
  linkedLyricLabel: string;
  linkedLyricPreviewLabel: string;
  visibility: {
    public: string;
    private: string;
  };
  publicShelf: {
    live: string;
    fallback: string;
  };
  roleView: {
    guest: string;
    member: string;
    owner: string;
  };
  sectionTitle: {
    guest: string;
    member: string;
    owner: string;
  };
  showcase: Array<{
    id: string;
    entryType: EntryType;
    title: string;
    note: string;
    visibility: 'public' | 'private';
    linkedLyricId?: string | null;
    demoParamsJson?: string | null;
    coverSeed?: string | null;
    createdAt?: string;
  }>;
}

export interface SweetenerCopy {
  eyebrow: string;
  title: string;
  description: string;
  opensAt: string;
  stillWrapped: string;
  preparing: string;
  opened: string;
  ownerEditTitleLabel: string;
  ownerEditTextLabel: string;
  ownerEditUrlLabel: string;
  ownerEditTypeLabel: string;
  ownerPublishLabel: string;
  ownerDraftLabel: string;
  ownerSaveLabel: string;
  ownerDeleteLabel: string;
  ownerDeleteConfirmLabel: string;
  ownerDeleteCancelLabel: string;
  ownerPublicLabel: string;
  ownerHiddenLabel: string;
  totalEntriesLabel: string;
  contentTypeLabels: {
    text: string;
    link: string;
    image: string;
    playlist: string;
  };
  openedLinkLabel: string;
  openedPlaylistLabel: string;
  imageAltLabel: string;
  emptyLinkLabel: string;
  emptyImageLabel: string;
  roleView: {
    guest: string;
    member: string;
    owner: string;
  };
  lockholeLabel: string;
  progressLabel: string;
}

export interface SystemCopy {
  welcomeHome: {
    day: string;
    midnight: string;
  };
  noRecordsYet: string;
  visitorMode: string;
  unlockPrompt: {
    drawer: string;
    input: string;
    submit: string;
    close: string;
    success: string;
    helper: string;
  };
  status: {
    saved: string;
    finished: string;
    unavailable: string;
    demoOnly: string;
    sessionRequired: string;
  };
  feedback: {
    unlockSuccess: string;
    unlockFailed: string;
    sessionExpired: string;
    sessionRefreshFailed: string;
    stateLoadFailed: string;
    archiveLoadFailed: string;
    sweetenerLoadFailed: string;
    lyricSaveSuccess: string;
    lyricSaveFailed: string;
    demoSaveSuccess: string;
    demoSaveFailed: string;
    ownerGiftSaveSuccess: string;
    ownerGiftSaveFailed: string;
    ownerVisibilitySaveSuccess: string;
    ownerVisibilitySaveFailed: string;
    ownerDeleteConfirm: string;
    ownerDeleteSuccess: string;
    ownerDeleteFailed: string;
    ownerInviteSaveSuccess: string;
    ownerInviteSaveFailed: string;
    ownerInviteToggleSuccess: string;
    ownerInviteToggleFailed: string;
  };
  previewContent: {
    safePlaceholderNote: string;
    mustReplaceNote: string;
  };
  ownerInvite: {
    title: string;
    description: string;
    labelField: string;
    addLabel: string;
    newCodeLabel: string;
    pauseLabel: string;
    wakeLabel: string;
    activeLabel: string;
    pausedLabel: string;
    defaultMemberLabel: string;
  };
  statusBar: {
    themeLabel: string;
    roleLabel: string;
    entryLabel: string;
    modeHint: string;
    debugLabel: string;
    sessionLabel: string;
    sessionChecking: string;
    sessionReady: string;
  };
}

export interface EditionCopy {
  demo: string;
  single: string;
  ep: string;
  miniAlbum: string;
  deluxe: string;
  midnight: string;
  collector: string;
  anniversary: string;
}

export type GiftCardContentStatus = 'draft' | 'published';
export type GiftCardDisplayState = 'locked' | 'wrapped' | 'opened';

export interface GiftCardContentSeed {
  id: string;
  title: string;
  unlockCount: number;
  status: GiftCardContentStatus;
  previewText: string;
  contentText: string;
  contentUrl: string;
  isPlaceholder: boolean;
  displayState: GiftCardDisplayState;
}
