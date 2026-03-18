import { useEffect, useMemo, useRef, useState } from 'react';
import { getDreamSynth } from '../audio/DreamSynth';
import { whisperCopy } from '../content';
import { useAuthSession } from '../features/auth';
import { WhisperParticleCanvas } from '../features/whisper/WhisperParticleCanvas';
import { useHandTracker } from '../features/whisper/useHandTracker';
import { useAppStore } from '../store/useAppStore';

export function WhisperPage() {
  const { authRole, canPersistEntries } = useAuthSession();
  const todayCheckedIn = useAppStore((state) => state.todayCheckedIn);
  const dreamSynth = useMemo(() => getDreamSynth(), []);
  const { videoRef, handState, isTracking, isLoading, error, startTracking, stopTracking } = useHandTracker();
  const handStateRef = useRef(handState);
  const [isAwake, setIsAwake] = useState(false);

  handStateRef.current = handState;

  useEffect(() => {
    if (!isAwake) {
      return;
    }

    let frameId = 0;

    const tick = () => {
      const latest = handStateRef.current;

      if (latest.hasHand) {
        dreamSynth.updateFilter(latest.yRatio);

        if (latest.pinchStarted) {
          dreamSynth.triggerNote(latest.xRatio);
        }
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      dreamSynth.stopAll();
    };
  }, [dreamSynth, isAwake]);

  useEffect(() => {
    return () => {
      void stopTracking();
    };
  }, [stopTracking]);

  const handleWake = async () => {
    await dreamSynth.init();
    await startTracking();
    setIsAwake(true);
  };

  const cameraStatus = error
    ? whisperCopy.cameraError
    : isLoading
      ? whisperCopy.cameraStarting
      : isTracking
        ? whisperCopy.cameraLive
        : whisperCopy.cameraLazyReady;
  const synthStatus = isAwake ? whisperCopy.wakeSynthReady : whisperCopy.wakeSynthLabel;

  return (
    <section className="whisper-stage">
      <WhisperParticleCanvas />
      <video ref={videoRef} className="whisper-stage__video" muted playsInline />

      <div className="whisper-stage__overlay">
        <p className="whisper-stage__eyebrow">{whisperCopy.eyebrow}</p>
        <h1>{whisperCopy.title}</h1>
        <p>{whisperCopy.description}</p>
        <button className="whisper-stage__wake" type="button" onClick={() => void handleWake()}>
          {whisperCopy.wakeSynthLabel}
        </button>
      </div>

      <div className="whisper-stage__status">
        <span>{synthStatus}</span>
        <span>{cameraStatus}</span>
        <span>{whisperCopy.pinchReady}</span>
        <span>{whisperCopy.roleMode[authRole]}</span>
        <span>{todayCheckedIn && canPersistEntries ? whisperCopy.lockedMessage : `${whisperCopy.touchReady} / ${whisperCopy.cameraLazyReady}`}</span>
      </div>
    </section>
  );
}
