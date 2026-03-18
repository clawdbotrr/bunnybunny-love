import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import { RibbonTag } from '../../components/RibbonTag';
import { SoftButton } from '../../components/SoftButton';
import { SurfaceCard } from '../../components/SurfaceCard';
import { whisperCopy } from '../../content';
import { mapCameraPointToEvent } from './useCameraMapping';
import type { DemoParams, DreamSynthPreset, DreamSynthScaleName } from './types';
import { useDreamSynthEngine } from './useDreamSynthEngine';

interface CameraModeProps {
  theme: 'day' | 'midnight';
  scale: DreamSynthScaleName;
  preset: DreamSynthPreset;
  onPreviewReady: (demoParams: DemoParams) => void;
}

interface HandLandmarkerLike {
  detectForVideo: (video: HTMLVideoElement, nowInMs: number) => {
    landmarks?: Array<Array<{ x: number; y: number }>>;
  };
  close?: () => void;
}

export function DreamSynthCameraMode({ theme, scale, preset, onPreviewReady }: CameraModeProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const frameRef = useRef<number | null>(null);
  const landmarkerRef = useRef<HandLandmarkerLike | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [hasStartedCamera, setHasStartedCamera] = useState(false);
  const [pointerTrail, setPointerTrail] = useState<{ x: number; y: number } | null>(null);
  const engine = useDreamSynthEngine({
    theme,
    scale,
    preset,
    inputMode: 'camera',
  });

  const cleanup = async () => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.srcObject = null;
    }
    landmarkerRef.current?.close?.();
    landmarkerRef.current = null;
    setHasStartedCamera(false);
    setIsReady(false);
    setPointerTrail(null);
    await engine.stopPreview();
  };

  const readFrames = () => {
    if (!videoRef.current || !landmarkerRef.current) {
      return;
    }

    const result = landmarkerRef.current.detectForVideo(videoRef.current, performance.now());
    const point = result.landmarks?.[0]?.[8];

    if (point && engine.isRecording && videoRef.current.videoWidth && videoRef.current.videoHeight) {
      setPointerTrail({
        x: point.x * 100,
        y: point.y * 100,
      });

      const mapped = mapCameraPointToEvent(
        {
          x: point.x * videoRef.current.videoWidth,
          y: point.y * videoRef.current.videoHeight,
        },
        videoRef.current.videoWidth,
        videoRef.current.videoHeight,
      );

      engine.recordEvent(mapped);
    }

    frameRef.current = requestAnimationFrame(readFrames);
  };

  const startCamera = async () => {
    if (!videoRef.current) {
      return;
    }

    if (streamRef.current) {
      return;
    }

    const tasksVision = await import('@mediapipe/tasks-vision');
    const resolver = await tasksVision.FilesetResolver.forVisionTasks(
      'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm',
    );
    const handLandmarker = await tasksVision.HandLandmarker.createFromOptions(resolver, {
      baseOptions: {
        modelAssetPath:
          'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
      },
      runningMode: 'VIDEO',
      numHands: 1,
    });

    landmarkerRef.current = handLandmarker as HandLandmarkerLike;
    streamRef.current = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: 'environment',
      },
      audio: false,
    });

    videoRef.current.srcObject = streamRef.current;
    await videoRef.current.play();
    setHasStartedCamera(true);
    setIsReady(true);
    readFrames();
  };

  useEffect(() => {
    return () => {
      void cleanup();
    };
  }, []);

  return (
    <SurfaceCard variant="panel" className="dream-panel">
      <div className="stack-row">
        <RibbonTag tone="muted">{whisperCopy.cameraModeLabel}</RibbonTag>
        <RibbonTag tone="muted">{hasStartedCamera ? whisperCopy.cameraGestureReady : whisperCopy.cameraLazyReady}</RibbonTag>
      </div>

      <div className="camera-shell">
        <video ref={videoRef} className="camera-shell__video" muted playsInline />
        <div className="camera-shell__veil" />
        <div className="camera-shell__grid" />
        {pointerTrail ? (
          <span
            className="camera-shell__trail"
            style={
              {
                left: `${pointerTrail.x}%`,
                top: `${pointerTrail.y}%`,
              } as CSSProperties
            }
          />
        ) : null}
      </div>

      <div className="unlock-actions">
        <SoftButton onClick={() => void startCamera()}>{isReady ? whisperCopy.cameraReady : whisperCopy.cameraModeLabel}</SoftButton>
        <SoftButton
          variant="secondary"
          onClick={() => {
            void engine.startRecording();
          }}
        >
          {whisperCopy.recordLabel}
        </SoftButton>
        <SoftButton
          variant="secondary"
          onClick={() => {
            const preview = engine.stopRecording();
            if (preview) {
              onPreviewReady(preview);
            }
          }}
        >
          {whisperCopy.stopLabel}
        </SoftButton>
      </div>
    </SurfaceCard>
  );
}
