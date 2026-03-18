import type { PointerEvent as ReactPointerEvent } from 'react';
import { useRef } from 'react';
import { RibbonTag } from '../../components/RibbonTag';
import { SoftButton } from '../../components/SoftButton';
import { SurfaceCard } from '../../components/SurfaceCard';
import { whisperCopy } from '../../content';
import { mapTouchToEvent } from './useTouchMapping';
import type { DemoParams, DreamSynthPreset, DreamSynthScaleName } from './types';
import { useDreamSynthEngine } from './useDreamSynthEngine';

interface DreamSynthTouchModeProps {
  theme: 'day' | 'midnight';
  scale: DreamSynthScaleName;
  preset: DreamSynthPreset;
  onPreviewReady: (demoParams: DemoParams) => void;
}

export function DreamSynthTouchMode({ theme, scale, preset, onPreviewReady }: DreamSynthTouchModeProps) {
  const padRef = useRef<HTMLDivElement | null>(null);
  const engine = useDreamSynthEngine({
    theme,
    scale,
    preset,
    inputMode: 'touch',
  });

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!engine.isRecording || !padRef.current) {
      return;
    }

    const mapped = mapTouchToEvent(
      {
        x: event.clientX,
        y: event.clientY,
      },
      padRef.current.getBoundingClientRect(),
      scale,
    );

    engine.recordEvent({
      note: mapped.note,
      velocity: mapped.velocity,
      brightness: mapped.brightness,
      duration_ms: 260,
    });
  };

  return (
    <SurfaceCard variant="glow" className="dream-panel">
      <div className="stack-row">
        <RibbonTag tone="glow">{whisperCopy.touchReady}</RibbonTag>
        <RibbonTag tone="muted">{scale}</RibbonTag>
      </div>

      <div
        ref={padRef}
        className={`dream-touch-pad ${engine.isRecording ? 'is-recording' : ''}`}
        onPointerDown={() => {
          void engine.startRecording();
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={() => {
          const preview = engine.stopRecording();
          if (preview) {
            onPreviewReady(preview);
          }
        }}
      >
        <span className="dream-touch-pad__label">{whisperCopy.touchReady}</span>
      </div>

      <div className="unlock-actions">
        <SoftButton
          onClick={() => {
            if (engine.previewDemo) {
              onPreviewReady(engine.previewDemo);
            }
            void engine.playPreview();
          }}
        >
          {whisperCopy.playLabel}
        </SoftButton>
        <SoftButton variant="secondary" onClick={() => engine.stopPreview()}>
          {whisperCopy.stopLabel}
        </SoftButton>
      </div>
    </SurfaceCard>
  );
}
