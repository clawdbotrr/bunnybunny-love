import { apiRequest } from './client';
import type { DemoEntrySummary, LyricEntrySummary } from '../../types/app';

interface LyricPayload {
  title?: string;
  lyric_text: string;
  entry_date?: string;
  theme_variant?: string;
  is_midnight?: boolean;
}

interface LyricResponse {
  ok: true;
  entry: LyricEntrySummary;
}

export const saveLyricRequest = (payload: LyricPayload) =>
  apiRequest<LyricResponse>('/api/whisper/lyric', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

interface DemoPayload {
  title?: string;
  demo_params_json: unknown;
  linked_lyric_id?: string | null;
  entry_date?: string;
  theme_variant?: string;
  is_midnight?: boolean;
}

interface DemoResponse {
  ok: true;
  entry: DemoEntrySummary;
}

export const saveDemoRequest = (payload: DemoPayload) =>
  apiRequest<DemoResponse>('/api/whisper/demo', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
