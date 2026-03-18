import { lazy, Suspense, useMemo, useState } from 'react';
import { RibbonTag } from '../../components/RibbonTag';
import { SoftButton } from '../../components/SoftButton';
import { SurfaceCard } from '../../components/SurfaceCard';
import { whisperCopy } from '../../content';
import { useAuthActions, useAuthSession } from '../auth';
import type { DemoParams, DreamSynthPreset, DreamSynthScaleName } from './types';
import { DreamSynthTouchMode } from './DreamSynthTouchMode';
import { getDreamSynthEngine } from './engineSingleton';

const LazyCameraMode = lazy(() => import('./cameraModeLazy'));

interface DreamSynthPanelProps {
  theme: 'day' | 'midnight';
  todayCheckedIn: boolean;
  availableLyrics: Array<{ id: string; title: string }>;
  onSaveDemo: (payload: { title?: string; demoParams: DemoParams; linkedLyricId?: string | null }) => Promise<void>;
}

export function DreamSynthPanel({ theme, todayCheckedIn, availableLyrics, onSaveDemo }: DreamSynthPanelProps) {
  const [preset, setPreset] = useState<DreamSynthPreset>(theme === 'midnight' ? 'dream-pad' : 'music-box');
  const [scale, setScale] = useState<DreamSynthScaleName>('major-pentatonic');
  const [mode, setMode] = useState<'touch' | 'camera'>('touch');
  const [previewDemo, setPreviewDemo] = useState<DemoParams | null>(null);
  const [title, setTitle] = useState('');
  const [linkedLyricId, setLinkedLyricId] = useState<string>('');
  const [feedback, setFeedback] = useState('');
  const { previewGuestSave } = useAuthActions();
  const { canPersistEntries, isGuest } = useAuthSession();

  const engine = useMemo(() => getDreamSynthEngine(), []);

  return (
    <div className="dream-panel-stack">
      <div className="page-shell__cluster">
        <RibbonTag tone="glow">{whisperCopy.demoLabel}</RibbonTag>
        <RibbonTag tone="muted">
          {whisperCopy.modeLabel}: {mode === 'touch' ? whisperCopy.touchModeLabel : whisperCopy.cameraModeLabel}
        </RibbonTag>
      </div>

      <SurfaceCard variant="panel" className="dream-meta-card">
        <div className="unlock-field">
          <span>{whisperCopy.titleInputLabel}</span>
          <input value={title} onChange={(event) => setTitle(event.target.value)} />
        </div>

        <div className="dream-select-grid">
          <label className="unlock-field">
            <span>{whisperCopy.presetLabel}</span>
            <select value={preset} onChange={(event) => setPreset(event.target.value as DreamSynthPreset)}>
              <option value="music-box">music box</option>
              <option value="soft-rhodes">soft rhodes</option>
              <option value="dream-pad">dream pad</option>
            </select>
          </label>
          <label className="unlock-field">
            <span>{whisperCopy.scaleLabel}</span>
            <select value={scale} onChange={(event) => setScale(event.target.value as DreamSynthScaleName)}>
              <option value="major-pentatonic">major pentatonic</option>
              <option value="maj7-arpeggio">maj7 arpeggio</option>
              <option value="lydian">lydian</option>
            </select>
          </label>
          <label className="unlock-field">
            <span>{whisperCopy.linkedLyricFieldLabel}</span>
            <select value={linkedLyricId} onChange={(event) => setLinkedLyricId(event.target.value)}>
              <option value="">{whisperCopy.noLinkedLyric}</option>
              {availableLyrics.map((lyric) => (
                <option key={lyric.id} value={lyric.id}>
                  {lyric.title}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="unlock-actions">
          <SoftButton variant={mode === 'touch' ? 'primary' : 'secondary'} onClick={() => setMode('touch')}>
            {whisperCopy.touchModeLabel}
          </SoftButton>
          <SoftButton variant={mode === 'camera' ? 'primary' : 'secondary'} onClick={() => setMode('camera')}>
            {whisperCopy.cameraModeLabel}
          </SoftButton>
        </div>
      </SurfaceCard>

      {mode === 'touch' ? (
        <DreamSynthTouchMode theme={theme} scale={scale} preset={preset} onPreviewReady={setPreviewDemo} />
      ) : (
        <Suspense fallback={<SurfaceCard variant="panel">{whisperCopy.cameraLoading}</SurfaceCard>}>
          <LazyCameraMode theme={theme} scale={scale} preset={preset} onPreviewReady={setPreviewDemo} />
        </Suspense>
      )}

      <SurfaceCard variant="gift" className="dream-save-card">
        <div className="unlock-actions">
          <SoftButton
            onClick={async () => {
              if (!previewDemo) {
                setFeedback(whisperCopy.saveFailed);
                return;
              }

              if (isGuest) {
                previewGuestSave('demo');
                setFeedback(whisperCopy.guestPlayedMessage);
                return;
              }

              if (todayCheckedIn && canPersistEntries) {
                setFeedback(whisperCopy.saveAlreadyDone);
                return;
              }

              try {
                await onSaveDemo({
                  title,
                  demoParams: {
                    ...previewDemo,
                    preset,
                    scale,
                    linked_lyric_id: linkedLyricId || null,
                  },
                  linkedLyricId: linkedLyricId || null,
                });
                setFeedback(whisperCopy.saveSuccess);
              } catch {
                setFeedback(whisperCopy.saveFailed);
              }
            }}
            disabled={!previewDemo}
          >
            {whisperCopy.entryCards[1].actionLabel}
          </SoftButton>
          <SoftButton
            variant="secondary"
            onClick={async () => {
              if (previewDemo) {
                await engine.init(preset);
                engine.playSequence(previewDemo);
              }
            }}
          >
            {whisperCopy.playLabel}
          </SoftButton>
          <SoftButton variant="secondary" onClick={() => engine.stop()}>
            {whisperCopy.stopLabel}
          </SoftButton>
        </div>
        <p>{feedback || whisperCopy.guestPlayedMessage}</p>
      </SurfaceCard>
    </div>
  );
}
