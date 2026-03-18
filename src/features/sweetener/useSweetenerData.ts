import { useEffect, useState } from 'react';
import { systemCopy } from '../../content';
import { getSweetenerRequest, type SweetenerApiCard } from '../../lib/api/sweetener';
import { useAppStore } from '../../store/useAppStore';

export function useSweetenerData() {
  const [giftCards, setGiftCards] = useState<SweetenerApiCard[]>([]);
  const [totalEntries, setTotalEntries] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const pushFeedback = useAppStore((state) => state.pushFeedback);

  const refreshSweetener = async () => {
    setIsLoading(true);
    try {
      const response = await getSweetenerRequest();
      setGiftCards(response.giftCards);
      setTotalEntries(response.totalEntries);
      return response;
    } catch (error) {
      pushFeedback({
        message: systemCopy.feedback.sweetenerLoadFailed,
        tone: 'error',
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void refreshSweetener().catch(() => undefined);
  }, []);

  return {
    giftCards,
    totalEntries,
    isLoading,
    refreshSweetener,
  };
}
