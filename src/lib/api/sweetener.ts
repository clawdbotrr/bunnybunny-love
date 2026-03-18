import { apiRequest } from './client';

export interface SweetenerApiCard {
  id: string;
  title: string;
  unlock_count: number;
  status: 'draft' | 'published';
  cover_style: string | null;
  content_type: 'text' | 'link' | 'image' | 'playlist' | null;
  content_text: string | null;
  content_url: string | null;
  updated_at: string;
  viewState: 'locked' | 'wrapped' | 'opened';
}

interface SweetenerResponse {
  ok: true;
  authRole: 'guest' | 'member' | 'owner';
  totalEntries: number | null;
  giftCards: SweetenerApiCard[];
}

export const getSweetenerRequest = () => apiRequest<SweetenerResponse>('/api/sweetener');
