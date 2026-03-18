import { useCallback, useEffect, useState } from 'react';
import { systemCopy } from '../../content';
import { getArchiveRequest } from '../../lib/api/archive';
import { useAppStore } from '../../store/useAppStore';
import { useAuthSession } from '../auth';

export function useArchiveRecords() {
  const { authRole } = useAuthSession();
  const archiveRecords = useAppStore((state) => state.archiveRecords);
  const setArchiveRecords = useAppStore((state) => state.setArchiveRecords);
  const pushFeedback = useAppStore((state) => state.pushFeedback);
  const [archiveSource, setArchiveSource] = useState<'public-records' | 'seed-showcase' | 'member-library' | 'owner-library'>('seed-showcase');
  const [isLoading, setIsLoading] = useState(true);

  const refreshArchive = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await getArchiveRequest();
      setArchiveRecords(response.items);
      setArchiveSource(response.source);
      return response;
    } catch (error) {
      pushFeedback({
        message: systemCopy.feedback.archiveLoadFailed,
        tone: 'error',
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [pushFeedback, setArchiveRecords]);

  useEffect(() => {
    void refreshArchive().catch(() => undefined);
  }, [authRole, refreshArchive, setArchiveRecords]);

  return {
    archiveRecords,
    archiveSource,
    isLoading,
    refreshArchive,
  };
}
