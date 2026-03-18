import { apiRequest } from './client';

interface StateResponse {
  ok: true;
  todayCheckedIn: boolean;
  totalEntries: number;
  currentEdition: string;
  nextUnlock: number | null;
}

export const getStateRequest = () => apiRequest<StateResponse>('/api/state');
