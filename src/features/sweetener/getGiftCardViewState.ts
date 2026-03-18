import type { SweetenerApiCard } from '../../lib/api/sweetener';

export type GiftCardViewState = 'locked' | 'wrapped' | 'opened';

export const getGiftCardViewState = (totalEntries: number | null, card: Pick<SweetenerApiCard, 'unlock_count' | 'status'>): GiftCardViewState => {
  if (totalEntries === null || totalEntries < card.unlock_count) {
    return 'locked';
  }

  if (card.status !== 'published') {
    return 'wrapped';
  }

  return 'opened';
};
