import type { DemoEventPoint } from './types';

export interface CameraFramePoint {
  x: number;
  y: number;
}

export const mapCameraPointToEvent = (point: CameraFramePoint, width: number, height: number): DemoEventPoint => {
  const xRatio = Math.min(1, Math.max(0, point.x / width));
  const yRatio = Math.min(1, Math.max(0, point.y / height));
  const notePool = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5'];
  const note = notePool[Math.min(notePool.length - 1, Math.floor(xRatio * notePool.length))];

  return {
    time_ms: 0,
    note,
    velocity: 0.4 + (1 - yRatio) * 0.4,
    brightness: 1 - yRatio,
    duration_ms: 280,
  };
};
