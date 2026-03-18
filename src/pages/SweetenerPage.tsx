import { useState } from 'react';
import { PageShell } from '../components/PageShell';
import { RibbonTag } from '../components/RibbonTag';
import { SoftButton } from '../components/SoftButton';
import { SurfaceCard } from '../components/SurfaceCard';
import { sweetenerCopy, systemCopy } from '../content';
import { UnlockDrawer, useAuthSession } from '../features/auth';
import { GiftCardContent } from '../features/sweetener/GiftCardContent';
import { patchGiftCardRequest } from '../lib/api/admin';
import { useSweetenerData } from '../features/sweetener/useSweetenerData';
import { useAppStore } from '../store/useAppStore';

export function SweetenerPage() {
  const { authRole, isGuest, isOwner } = useAuthSession();
  const [drafts, setDrafts] = useState<
    Record<string, { title: string; contentText: string; contentUrl: string; contentType: 'text' | 'link' | 'image' | 'playlist'; status: 'draft' | 'published' }>
  >({});
  const [savingGiftCardId, setSavingGiftCardId] = useState<string | null>(null);
  const { giftCards, totalEntries, refreshSweetener } = useSweetenerData();
  const pushFeedback = useAppStore((state) => state.pushFeedback);

  return (
    <PageShell
      eyebrow={sweetenerCopy.eyebrow}
      title={sweetenerCopy.title}
      description={sweetenerCopy.description}
      actions={
        <>
          <RibbonTag>{sweetenerCopy.roleView[authRole]}</RibbonTag>
          {isGuest ? <UnlockDrawer /> : null}
          {!isGuest ? (
            <RibbonTag tone={isOwner ? 'opened' : 'glow'}>
              {sweetenerCopy.totalEntriesLabel}: {totalEntries ?? 0}
            </RibbonTag>
          ) : null}
        </>
      }
    >
      <div className="page-cards page-cards--three">
        {giftCards.map((giftCard) => {
          const viewState = giftCard.viewState;
          const draft = drafts[giftCard.id] ?? {
            title: giftCard.title,
            contentText: giftCard.content_text ?? '',
            contentUrl: giftCard.content_url ?? '',
            contentType: giftCard.content_type ?? 'text',
            status: giftCard.status,
          };

          return (
            <SurfaceCard
              key={giftCard.id}
              variant={viewState === 'opened' ? 'glow' : 'gift'}
              className={`gift-card gift-card--${viewState}`}
            >
              <RibbonTag tone={viewState === 'opened' ? 'opened' : viewState === 'locked' ? 'locked' : 'accent'}>
                {viewState === 'locked'
                  ? sweetenerCopy.opensAt.replace('{count}', String(giftCard.unlock_count))
                  : viewState === 'wrapped'
                    ? sweetenerCopy.stillWrapped
                    : sweetenerCopy.opened}
              </RibbonTag>
              <h2>{giftCard.title}</h2>
              <GiftCardContent card={giftCard} viewState={viewState} />
              <p>{isGuest ? systemCopy.visitorMode : `${sweetenerCopy.progressLabel}: ${giftCard.unlock_count}`}</p>

              {isOwner ? (
                <div className="owner-inline-panel">
                  <label className="unlock-field">
                    <span>{sweetenerCopy.ownerEditTitleLabel}</span>
                    <input
                      value={draft.title}
                      onChange={(event) =>
                        setDrafts((current) => ({
                          ...current,
                          [giftCard.id]: {
                            ...draft,
                            title: event.target.value,
                          },
                        }))
                      }
                    />
                  </label>
                  <label className="unlock-field">
                    <span>{sweetenerCopy.ownerEditTextLabel}</span>
                    <textarea
                      value={draft.contentText}
                      rows={4}
                      onChange={(event) =>
                        setDrafts((current) => ({
                          ...current,
                          [giftCard.id]: {
                            ...draft,
                            contentText: event.target.value,
                          },
                        }))
                      }
                    />
                  </label>
                  <label className="unlock-field">
                    <span>{sweetenerCopy.ownerEditUrlLabel}</span>
                    <input
                      value={draft.contentUrl}
                      onChange={(event) =>
                        setDrafts((current) => ({
                          ...current,
                          [giftCard.id]: {
                            ...draft,
                            contentUrl: event.target.value,
                          },
                        }))
                      }
                    />
                  </label>
                  <label className="unlock-field">
                    <span>{sweetenerCopy.ownerEditTypeLabel}</span>
                    <select
                      value={draft.contentType}
                      onChange={(event) =>
                        setDrafts((current) => ({
                          ...current,
                          [giftCard.id]: {
                            ...draft,
                            contentType: event.target.value as 'text' | 'link' | 'image' | 'playlist',
                          },
                        }))
                      }
                    >
                      <option value="text">{sweetenerCopy.contentTypeLabels.text}</option>
                      <option value="link">{sweetenerCopy.contentTypeLabels.link}</option>
                      <option value="image">{sweetenerCopy.contentTypeLabels.image}</option>
                      <option value="playlist">{sweetenerCopy.contentTypeLabels.playlist}</option>
                    </select>
                  </label>
                  <div className="unlock-actions">
                    <SoftButton
                      variant={draft.status === 'published' ? 'primary' : 'secondary'}
                      onClick={() =>
                        setDrafts((current) => ({
                          ...current,
                          [giftCard.id]: {
                            ...draft,
                            status: 'published',
                          },
                        }))
                      }
                    >
                      {sweetenerCopy.ownerPublishLabel}
                    </SoftButton>
                    <SoftButton
                      variant={draft.status === 'draft' ? 'primary' : 'secondary'}
                      onClick={() =>
                        setDrafts((current) => ({
                          ...current,
                          [giftCard.id]: {
                            ...draft,
                            status: 'draft',
                          },
                        }))
                      }
                    >
                      {sweetenerCopy.ownerDraftLabel}
                    </SoftButton>
                    <SoftButton
                      disabled={savingGiftCardId === giftCard.id}
                      onClick={async () => {
                        setSavingGiftCardId(giftCard.id);

                        try {
                          await patchGiftCardRequest(giftCard.id, {
                            title: draft.title,
                            content_text: draft.contentText,
                            content_url: draft.contentUrl,
                            content_type: draft.contentType,
                            status: draft.status,
                          });
                          await refreshSweetener().catch(() => undefined);
                          pushFeedback({
                            message: systemCopy.feedback.ownerGiftSaveSuccess,
                            tone: 'success',
                          });
                        } catch {
                          pushFeedback({
                            message: systemCopy.feedback.ownerGiftSaveFailed,
                            tone: 'error',
                          });
                        } finally {
                          setSavingGiftCardId(null);
                        }
                      }}
                    >
                      {sweetenerCopy.ownerSaveLabel}
                    </SoftButton>
                  </div>
                </div>
              ) : null}
            </SurfaceCard>
          );
        })}
      </div>
    </PageShell>
  );
}
