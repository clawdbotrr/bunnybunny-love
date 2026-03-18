export type GiftCardViewState = 'locked' | 'wrapped' | 'opened';

export const getGiftCardViewState = (totalEntries: number | null, unlockCount: number, status: 'draft' | 'published') => {
  if (totalEntries === null || totalEntries < unlockCount) {
    return 'locked' as GiftCardViewState;
  }

  if (status !== 'published') {
    return 'wrapped' as GiftCardViewState;
  }

  return 'opened' as GiftCardViewState;
};
