export interface Env {
  DB: D1Database;
}

export type AppRole = 'guest' | 'member' | 'owner';
export type UnlockMethod = 'magic-link' | 'passcode';

export interface SessionUser {
  userId: string;
  authRole: Exclude<AppRole, 'guest'>;
  label: string | null;
}

export interface SessionContext {
  sessionId: string;
  token: string;
  user: SessionUser;
  expiresAt: string;
}

export interface AppStatePayload {
  todayCheckedIn: boolean;
  totalEntries: number;
  currentEdition: string;
  nextUnlock: number | null;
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

export interface GiftCardRecord {
  id: string;
  title: string;
  unlock_count: number;
  status: 'draft' | 'published';
  cover_style: string | null;
  content_type: 'text' | 'link' | 'image' | 'playlist' | null;
  content_text: string | null;
  content_url: string | null;
  updated_at: string;
}
