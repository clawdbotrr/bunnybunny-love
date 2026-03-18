import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { PageShell } from '../components/PageShell';
import { RecordShell } from '../components/RecordShell';
import { RibbonTag } from '../components/RibbonTag';
import { SoftButton } from '../components/SoftButton';
import { SurfaceCard } from '../components/SurfaceCard';
import { afterglowCopy, sweetenerCopy, systemCopy } from '../content';
import { deleteEntryRequest, patchEntryVisibilityRequest } from '../lib/api/admin';
import { PlaybackHalo, getCoverSeedStyle, useArchiveRecords } from '../features/archive';
import { useAuthSession } from '../features/auth';
import { getDreamSynthEngine } from '../features/dreamSynth';
import { isDemoParams } from '../features/dreamSynth/serializers';
import type { DemoParams } from '../features/dreamSynth';
import { useAppStore } from '../store/useAppStore';

const formatDate = (value?: string) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(value ?? Date.now()));

export function AfterglowPage() {
  const { authRole, isGuest, isOwner } = useAuthSession();
  const themeMode = useAppStore((state) => state.themeMode);
  const pushFeedback = useAppStore((state) => state.pushFeedback);
  const { archiveRecords, archiveSource, refreshArchive } = useArchiveRecords();
  const engine = getDreamSynthEngine();
  const [activePlaybackId, setActivePlaybackId] = useState<string | null>(null);
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);
  const [busyEntryId, setBusyEntryId] = useState<string | null>(null);
  const showcaseItems =
    archiveRecords.length > 0
      ? archiveRecords
      : isGuest
        ? afterglowCopy.showcase.filter((item) => item.visibility === 'public')
        : afterglowCopy.showcase;
  const hasRecords = showcaseItems.length > 0;
  const playbackDetails = useMemo(() => {
    if (!activePlaybackId) {
      return null;
    }

    const activeRecord = showcaseItems.find((item) => item.id === activePlaybackId);

    if (!activeRecord?.demoParamsJson) {
      return null;
    }

    const parsed = JSON.parse(activeRecord.demoParamsJson) as unknown;
    return isDemoParams(parsed) ? (parsed as DemoParams) : null;
  }, [activePlaybackId, showcaseItems]);

  useEffect(() => {
    if (!playbackDetails || !activePlaybackId) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      engine.stop();
      setActivePlaybackId(null);
    }, playbackDetails.duration_ms + 180);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [activePlaybackId, engine, playbackDetails]);

  useEffect(() => {
    return () => {
      engine.stop();
    };
  }, [engine]);

  return (
    <PageShell
      eyebrow={afterglowCopy.eyebrow}
      title={afterglowCopy.title}
      description={afterglowCopy.description}
      actions={
        <>
          <RibbonTag>{afterglowCopy.roleView[authRole]}</RibbonTag>
          <RibbonTag tone="muted">{afterglowCopy.sectionTitle[authRole]}</RibbonTag>
          <RibbonTag tone="muted">{afterglowCopy.latestLabel}</RibbonTag>
        </>
      }
      aside={<PlaybackHalo demoParams={playbackDetails} active={Boolean(activePlaybackId)} themeMode={themeMode} />}
    >
      <div className="page-shell__cluster">
        <RibbonTag tone="muted">{isGuest ? systemCopy.visitorMode : systemCopy.unlockPrompt.success}</RibbonTag>
        {isGuest ? <RibbonTag tone="muted">{archiveSource === 'public-records' ? afterglowCopy.publicShelf.live : afterglowCopy.publicShelf.fallback}</RibbonTag> : null}
      </div>

      <div className="afterglow-layout">
        <SurfaceCard variant="panel" className="afterglow-empty-card">
          <h2>{afterglowCopy.emptyState}</h2>
          <p>{afterglowCopy.emptyHint}</p>
          <p>{afterglowCopy.playDemo}</p>
          {isOwner ? <p>{systemCopy.status.saved}</p> : null}
        </SurfaceCard>

        <section className="afterglow-collection">
          <div className="afterglow-collection__header">
            <div>
              <h2>{afterglowCopy.sectionTitle[authRole]}</h2>
              <p>{afterglowCopy.linerNotes}</p>
            </div>
            <RibbonTag tone="muted">{hasRecords ? `${showcaseItems.length}` : '0'}</RibbonTag>
          </div>

          {hasRecords ? (
            <div className="record-grid">
              {showcaseItems.map((item, index) => {
                const coverStyle = getCoverSeedStyle(item.coverSeed);
                const isPublicEntry = item.visibility === 'public' || ('isPublic' in item && item.isPublic === true);
                const parsedDemo =
                  item.entryType === 'demo' && item.demoParamsJson
                    ? ((() => {
                        const parsed = JSON.parse(item.demoParamsJson) as unknown;
                        return isDemoParams(parsed) ? (parsed as DemoParams) : null;
                      })())
                    : null;

                return (
                  <div key={item.id} className="record-grid__item" style={{ ['--stagger-index' as string]: index } as CSSProperties}>
                    <RecordShell
                      entryType={item.entryType}
                      title={item.title}
                      note={item.note}
                      dateLabel={formatDate(item.createdAt)}
                      typeLabel={item.entryType === 'demo' ? afterglowCopy.demoTypeLabel : afterglowCopy.lyricTypeLabel}
                      statusLabel={afterglowCopy.visibility[item.visibility]}
                      linkedLabel={item.linkedLyricId ? `${afterglowCopy.linkedLyricLabel} · ${afterglowCopy.linkedLyricPreviewLabel}` : null}
                      coverStyle={coverStyle}
                      visual={<PlaybackHalo demoParams={parsedDemo} active={activePlaybackId === item.id} themeMode={themeMode} />}
                      actions={
                        <>
                          {item.entryType === 'demo' ? (
                            <>
                              <SoftButton
                                onClick={async () => {
                                  if (!parsedDemo) {
                                    return;
                                  }

                                  await engine.init(parsedDemo.preset);
                                  engine.playSequence(parsedDemo);
                                  setActivePlaybackId(item.id);
                                }}
                              >
                                {afterglowCopy.playDemo}
                              </SoftButton>
                              <SoftButton
                                variant="secondary"
                                onClick={() => {
                                  engine.stop();
                                  setActivePlaybackId((current) => (current === item.id ? null : current));
                                }}
                              >
                                {afterglowCopy.stopDemo}
                              </SoftButton>
                            </>
                          ) : null}
                          {isOwner ? (
                            <>
                              <SoftButton
                                disabled={busyEntryId === item.id}
                                variant="secondary"
                                onClick={async () => {
                                  setBusyEntryId(item.id);

                                  try {
                                    await patchEntryVisibilityRequest(item.id, {
                                      is_public: !isPublicEntry,
                                    });
                                    await refreshArchive().catch(() => undefined);
                                    pushFeedback({
                                      message: systemCopy.feedback.ownerVisibilitySaveSuccess,
                                      tone: 'success',
                                    });
                                  } catch {
                                    pushFeedback({
                                      message: systemCopy.feedback.ownerVisibilitySaveFailed,
                                      tone: 'error',
                                    });
                                  } finally {
                                    setBusyEntryId(null);
                                  }
                                }}
                              >
                                {isPublicEntry ? sweetenerCopy.ownerHiddenLabel : sweetenerCopy.ownerPublicLabel}
                              </SoftButton>
                              {deleteCandidateId === item.id ? (
                                <>
                                  <SoftButton
                                    disabled={busyEntryId === item.id}
                                    variant="secondary"
                                    onClick={async () => {
                                      setBusyEntryId(item.id);

                                      try {
                                        await deleteEntryRequest(item.id);
                                        await refreshArchive().catch(() => undefined);
                                        setDeleteCandidateId(null);
                                        pushFeedback({
                                          message: systemCopy.feedback.ownerDeleteSuccess,
                                          tone: 'success',
                                        });
                                      } catch {
                                        pushFeedback({
                                          message: systemCopy.feedback.ownerDeleteFailed,
                                          tone: 'error',
                                        });
                                      } finally {
                                        setBusyEntryId(null);
                                      }
                                    }}
                                  >
                                    {sweetenerCopy.ownerDeleteConfirmLabel}
                                  </SoftButton>
                                  <SoftButton variant="secondary" onClick={() => setDeleteCandidateId(null)}>
                                    {sweetenerCopy.ownerDeleteCancelLabel}
                                  </SoftButton>
                                </>
                              ) : (
                                <SoftButton
                                  variant="secondary"
                                  onClick={() => {
                                    setDeleteCandidateId(item.id);
                                    pushFeedback({
                                      message: systemCopy.feedback.ownerDeleteConfirm,
                                      tone: 'info',
                                    });
                                  }}
                                >
                                  {sweetenerCopy.ownerDeleteLabel}
                                </SoftButton>
                              )}
                            </>
                          ) : null}
                        </>
                      }
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            <SurfaceCard variant="gift" className="afterglow-empty-card afterglow-empty-card--inline">
              <h3>{afterglowCopy.emptyState}</h3>
              <p>{afterglowCopy.emptyHint}</p>
            </SurfaceCard>
          )}
        </section>
      </div>
    </PageShell>
  );
}
