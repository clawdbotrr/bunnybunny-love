import { useState } from 'react';
import { PageShell } from '../components/PageShell';
import { RibbonTag } from '../components/RibbonTag';
import { SoftButton } from '../components/SoftButton';
import { SurfaceCard } from '../components/SurfaceCard';
import { systemCopy, whisperCopy } from '../content';
import { DreamSynthPanel } from '../features/dreamSynth';
import { useAuthActions, useAuthSession } from '../features/auth';
import { ApiError } from '../lib/api/client';
import { useAppStore } from '../store/useAppStore';
import { useLyricSubmit } from '../features/whisper/useLyricSubmit';
import { useDemoSubmit } from '../features/whisper/useDemoSubmit';

export function WhisperPage() {
  const [title, setTitle] = useState('');
  const [lyricText, setLyricText] = useState('');
  const [feedback, setFeedback] = useState('');
  const { authRole, canPersistEntries, guestPlayPreview } = useAuthSession();
  const { previewGuestSave } = useAuthActions();
  const todayCheckedIn = useAppStore((state) => state.todayCheckedIn);
  const themeMode = useAppStore((state) => state.themeMode);
  const archiveRecords = useAppStore((state) => state.archiveRecords);
  const pushFeedback = useAppStore((state) => state.pushFeedback);
  const { submitLyric } = useLyricSubmit();
  const { submitDemo } = useDemoSubmit();
  const availableLyrics = archiveRecords.filter((record) => record.entryType === 'lyric').map((record) => ({ id: record.id, title: record.title }));

  const handleLyricSave = async () => {
    if (!lyricText.trim()) {
      setFeedback(whisperCopy.saveFailed);
      return;
    }

    if (!canPersistEntries) {
      previewGuestSave('lyric');
      setFeedback(whisperCopy.guestPlayedMessage);
      return;
    }

    try {
      const entry = await submitLyric({
        title,
        lyricText,
        themeVariant: themeMode,
        isMidnight: themeMode === 'midnight',
      });

      if (entry) {
        setFeedback(systemCopy.feedback.lyricSaveSuccess);
        pushFeedback({
          message: systemCopy.feedback.lyricSaveSuccess,
          tone: 'success',
        });
        setTitle('');
        setLyricText('');
      }
    } catch (error) {
      if (error instanceof ApiError && error.code === 'entry_already_exists') {
        setFeedback(whisperCopy.saveAlreadyDone);
        pushFeedback({
          message: whisperCopy.saveAlreadyDone,
          tone: 'info',
        });
        return;
      }

      if (error instanceof ApiError && error.code === 'session_required') {
        setFeedback(systemCopy.status.sessionRequired);
        pushFeedback({
          message: systemCopy.status.sessionRequired,
          tone: 'error',
        });
        return;
      }

      setFeedback(systemCopy.feedback.lyricSaveFailed);
      pushFeedback({
        message: systemCopy.feedback.lyricSaveFailed,
        tone: 'error',
      });
    }
  };

  return (
    <PageShell
      eyebrow={whisperCopy.eyebrow}
      title={whisperCopy.title}
      description={whisperCopy.description}
    >
      <div className="page-shell__cluster">
        <RibbonTag tone="muted">{whisperCopy.inputPrompt}</RibbonTag>
        <RibbonTag>{whisperCopy.roleMode[authRole]}</RibbonTag>
      </div>

      <div className="page-cards page-cards--two">
        {whisperCopy.entryCards.map((card) => (
          <SurfaceCard
            key={card.entryType}
            variant={card.entryType === 'lyric' ? 'gift' : 'glow'}
            className={card.state === 'locked' || (todayCheckedIn && card.entryType === 'demo') ? 'surface-card--locked' : ''}
          >
            <div className="stack-row">
              <RibbonTag tone={card.state === 'locked' || (todayCheckedIn && card.entryType === 'demo') ? 'locked' : 'accent'}>
                {card.state === 'locked' || (todayCheckedIn && card.entryType === 'demo') ? whisperCopy.lockedMessage : card.title}
              </RibbonTag>
            </div>

            <h2>{card.title}</h2>
            <p>{card.description}</p>

            {card.entryType === 'lyric' ? (
              <div className="lyric-form">
                <label className="unlock-field">
                  <span>{whisperCopy.titleInputLabel}</span>
                  <input value={title} onChange={(event) => setTitle(event.target.value)} />
                </label>
                <label className="unlock-field">
                  <span>{whisperCopy.lyricInputLabel}</span>
                  <textarea value={lyricText} onChange={(event) => setLyricText(event.target.value)} rows={6} />
                </label>
                <SoftButton variant="primary" onClick={handleLyricSave} disabled={todayCheckedIn && canPersistEntries}>
                  {card.actionLabel}
                </SoftButton>
              </div>
            ) : (
              <DreamSynthPanel
                theme={themeMode}
                todayCheckedIn={todayCheckedIn}
                availableLyrics={availableLyrics}
                onSaveDemo={async ({ title: demoTitle, demoParams, linkedLyricId }) => {
                  try {
                    await submitDemo({
                      title: demoTitle,
                      demoParams,
                      linkedLyricId,
                      themeVariant: themeMode,
                      isMidnight: themeMode === 'midnight',
                    });
                    setFeedback(systemCopy.feedback.demoSaveSuccess);
                    pushFeedback({
                      message: systemCopy.feedback.demoSaveSuccess,
                      tone: 'success',
                    });
                  } catch (error) {
                    if (error instanceof ApiError && error.code === 'entry_already_exists') {
                      setFeedback(whisperCopy.saveAlreadyDone);
                      pushFeedback({
                        message: whisperCopy.saveAlreadyDone,
                        tone: 'info',
                      });
                      return;
                    }

                    if (error instanceof ApiError && error.code === 'session_required') {
                      setFeedback(systemCopy.status.sessionRequired);
                      pushFeedback({
                        message: systemCopy.status.sessionRequired,
                        tone: 'error',
                      });
                      return;
                    }

                    setFeedback(systemCopy.feedback.demoSaveFailed);
                    pushFeedback({
                      message: systemCopy.feedback.demoSaveFailed,
                      tone: 'error',
                    });
                  }
                }}
              />
            )}
          </SurfaceCard>
        ))}
      </div>

      <SurfaceCard as="section" variant="panel" className="note-panel">
        <RibbonTag tone="muted">
          {feedback || guestPlayPreview ? whisperCopy.previewTitle : whisperCopy.guestPlayedMessage}
        </RibbonTag>
        <p>{feedback || guestPlayPreview?.message || whisperCopy.lockedMessage}</p>
      </SurfaceCard>
    </PageShell>
  );
}
