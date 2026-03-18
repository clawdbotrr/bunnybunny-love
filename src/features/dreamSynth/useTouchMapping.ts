import { getScaleNotes } from './scales';
import type { DreamSynthScaleName, TouchPoint } from './types';

export const mapTouchToEvent = (
  point: TouchPoint,
  bounds: DOMRect,
  scaleName: DreamSynthScaleName,
): { note: string; velocity: number; brightness: number } => {
  const xRatio = Math.min(1, Math.max(0, (point.x - bounds.left) / bounds.width));
  const yRatio = Math.min(1, Math.max(0, (point.y - bounds.top) / bounds.height));
  const notes = getScaleNotes(scaleName);
  const noteIndex = Math.min(notes.length - 1, Math.floor(xRatio * notes.length));
  const note = notes[noteIndex];
  const brightness = 1 - yRatio;
  const velocity = 0.35 + brightness * 0.5;

  return {
    note,
    velocity,
    brightness,
  };
};
