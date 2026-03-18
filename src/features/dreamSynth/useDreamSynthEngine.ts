import { useEffect, useRef, useState } from 'react';
import { getDreamSynthEngine } from './engineSingleton';
import { buildDemoParams } from './serializers';
import type { DemoEventPoint, DemoParams, DreamSynthInputMode, DreamSynthPreset, DreamSynthScaleName } from './types';

const DEFAULT_RECORDING_MS = 8_000;
const MAX_RECORDING_MS = 12_000;

export function useDreamSynthEngine(config: {
  theme: 'day' | 'midnight';
  scale: DreamSynthScaleName;
  preset: DreamSynthPreset;
  inputMode: DreamSynthInputMode;
}) {
  const engineRef = useRef(getDreamSynthEngine());
  const eventsRef = useRef<DemoEventPoint[]>([]);
  const recordingStartRef = useRef<number | null>(null);
  const stopTimerRef = useRef<number | null>(null);

  const [isReady, setIsReady] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [previewDemo, setPreviewDemo] = useState<DemoParams | null>(null);

  const init = async () => {
    await engineRef.current.init(config.preset);
    setIsReady(true);
  };

  const recordEvent = (event: Omit<DemoEventPoint, 'time_ms'>) => {
    if (!isRecording || recordingStartRef.current === null) {
      return;
    }

    const timeMs = Date.now() - recordingStartRef.current;

    eventsRef.current.push({
      ...event,
      time_ms: timeMs,
    });

    engineRef.current.playEvent({
      note: event.note,
      velocity: event.velocity,
      brightness: event.brightness,
      durationMs: event.duration_ms,
      timeMs,
    });
  };

  const stopRecording = () => {
    setIsRecording(false);

    const lastEvent = eventsRef.current[eventsRef.current.length - 1];
    const durationMs = Math.min(MAX_RECORDING_MS, lastEvent?.time_ms ?? DEFAULT_RECORDING_MS);
    const demoParams = buildDemoParams({
      theme: config.theme,
      scale: config.scale,
      preset: config.preset,
      inputMode: config.inputMode,
      durationMs,
      events: eventsRef.current,
    });

    setPreviewDemo(demoParams);
    recordingStartRef.current = null;

    if (stopTimerRef.current) {
      window.clearTimeout(stopTimerRef.current);
      stopTimerRef.current = null;
    }

    return demoParams;
  };

  const startRecording = async () => {
    await init();
    eventsRef.current = [];
    recordingStartRef.current = Date.now();
    setIsRecording(true);

    stopTimerRef.current = window.setTimeout(() => {
      stopRecording();
    }, DEFAULT_RECORDING_MS);
  };

  const playPreview = async (demoParams?: DemoParams | null) => {
    const nextDemo = demoParams ?? previewDemo;

    if (!nextDemo) {
      return;
    }

    await init();
    engineRef.current.playSequence(nextDemo);
  };

  const stopPreview = () => {
    engineRef.current.stop();
  };

  useEffect(() => {
    return () => {
      if (stopTimerRef.current) {
        window.clearTimeout(stopTimerRef.current);
      }
      void engineRef.current.suspend();
    };
  }, []);

  return {
    init,
    isReady,
    isRecording,
    previewDemo,
    startRecording,
    stopRecording,
    recordEvent,
    playPreview,
    stopPreview,
  };
}
