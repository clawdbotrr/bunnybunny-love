import { apiRequest } from './client';

export interface InviteCodeSummary {
  id: string;
  label: string | null;
  role: 'member';
  is_active: boolean;
  created_at: string;
}

export const patchGiftCardRequest = (
  id: string,
  payload: {
    title?: string;
    content_text?: string;
    content_url?: string;
    content_type?: 'text' | 'link' | 'image' | 'playlist';
    status?: 'draft' | 'published';
  },
) =>
  apiRequest<{ ok: true }>(`/api/admin/gift-cards/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });

export const patchEntryVisibilityRequest = (id: string, payload: { is_public: boolean }) =>
  apiRequest<{ ok: true }>(`/api/admin/entries/${id}/visibility`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });

export const deleteEntryRequest = (id: string) =>
  apiRequest<{ ok: true }>(`/api/admin/entries/${id}`, {
    method: 'DELETE',
    body: JSON.stringify({}),
  });

export const getInviteCodesRequest = () =>
  apiRequest<{ ok: true; items: InviteCodeSummary[] }>('/api/admin/invite-codes');

export const createInviteCodeRequest = (payload: { label?: string }) =>
  apiRequest<{ ok: true; rawCode: string; item: InviteCodeSummary }>('/api/admin/invite-codes', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const patchInviteCodeRequest = (id: string, payload: { is_active: boolean }) =>
  apiRequest<{ ok: true }>(`/api/admin/invite-codes/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
