import type { DreamSynthScaleName } from './types';

const scales: Record<DreamSynthScaleName, string[]> = {
  'major-pentatonic': ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5'],
  'maj7-arpeggio': ['C4', 'E4', 'G4', 'B4', 'C5', 'E5', 'G5', 'B5'],
  lydian: ['C4', 'D4', 'E4', 'F#4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5'],
};

export const getScaleNotes = (scaleName: DreamSynthScaleName) => scales[scaleName];
