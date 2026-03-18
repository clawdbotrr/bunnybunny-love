import { useCallback, useEffect, useRef, useState } from 'react';

interface HandLandmarkerLike {
  detectForVideo: (
    video: HTMLVideoElement,
    nowInMs: number,
  ) => {
    landmarks?: Array<Array<{ x: number; y: number }>>;
  };
  close?: () => void;
}

export interface HandTrackerState {
  xRatio: number;
  yRatio: number;
  pinchDistance: number;
  isPinching: boolean;
  pinchStarted: boolean;
  hasHand: boolean;
}

const EMPTY_TRACKER_STATE: HandTrackerState = {
  xRatio: 0.5,
  yRatio: 0.5,
  pinchDistance: 1,
  isPinching: false,
  pinchStarted: false,
  hasHand: false,
};

const PINCH_THRESHOLD = 0.06;
const VISION_WASM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm';
const HAND_MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

export function useHandTracker() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const frameRef = useRef<number | null>(null);
  const landmarkerRef = useRef<HandLandmarkerLike | null>(null);
  const previousPinchRef = useRef(false);
  const [isTracking, setIsTracking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [handState, setHandState] = useState<HandTrackerState>(EMPTY_TRACKER_STATE);

  const stopTracking = useCallback(async () => {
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
    previousPinchRef.current = false;
    setIsTracking(false);
    setIsLoading(false);
    setHandState(EMPTY_TRACKER_STATE);
  }, []);

  const startTracking = useCallback(async () => {
    if (isTracking || isLoading || !videoRef.current) {
      return;
    }

    try {
      setError(null);
      setIsLoading(true);

      const tasksVision = await import('@mediapipe/tasks-vision');
      const resolver = await tasksVision.FilesetResolver.forVisionTasks(VISION_WASM_URL);
      const handLandmarker = await tasksVision.HandLandmarker.createFromOptions(resolver, {
        baseOptions: {
          modelAssetPath: HAND_MODEL_URL,
        },
        runningMode: 'VIDEO',
        numHands: 1,
      });

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
        },
        audio: false,
      });

      landmarkerRef.current = handLandmarker as HandLandmarkerLike;
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      const readFrame = () => {
        if (!videoRef.current || !landmarkerRef.current) {
          return;
        }

        const result = landmarkerRef.current.detectForVideo(videoRef.current, performance.now());
        const landmarks = result.landmarks?.[0];

        if (!landmarks) {
          previousPinchRef.current = false;
          setHandState((current) => ({
            ...current,
            hasHand: false,
            isPinching: false,
            pinchStarted: false,
            pinchDistance: 1,
          }));
          frameRef.current = requestAnimationFrame(readFrame);
          return;
        }

        const indexTip = landmarks[8];
        const thumbTip = landmarks[4];
        const dx = indexTip.x - thumbTip.x;
        const dy = indexTip.y - thumbTip.y;
        const pinchDistance = Math.sqrt(dx * dx + dy * dy);
        const isPinching = pinchDistance < PINCH_THRESHOLD;
        const pinchStarted = isPinching && !previousPinchRef.current;

        previousPinchRef.current = isPinching;
        setHandState({
          xRatio: indexTip.x,
          yRatio: indexTip.y,
          pinchDistance,
          isPinching,
          pinchStarted,
          hasHand: true,
        });

        frameRef.current = requestAnimationFrame(readFrame);
      };

      setIsTracking(true);
      setIsLoading(false);
      readFrame();
    } catch (caughtError) {
      await stopTracking();
      setError(caughtError instanceof Error ? caughtError.message : 'camera unavailable');
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, isTracking, stopTracking]);

  useEffect(() => {
    return () => {
      void stopTracking();
    };
  }, [stopTracking]);

  return {
    videoRef,
    handState,
    isTracking,
    isLoading,
    error,
    startTracking,
    stopTracking,
  };
}
