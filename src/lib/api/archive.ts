import { apiRequest } from './client';
import type { ArchiveRecord, ArchiveSource, AuthRole } from '../../types/app';

interface ArchiveResponse {
  ok: true;
  items: ArchiveRecord[];
  visibility: AuthRole;
  source: ArchiveSource;
}

export const getArchiveRequest = () => apiRequest<ArchiveResponse>('/api/archive');
