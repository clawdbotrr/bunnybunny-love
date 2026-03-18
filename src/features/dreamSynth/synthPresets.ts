import type { DreamSynthPreset } from './types';

export interface SynthPresetConfig {
  attack: number;
  release: number;
  filterFrequency: number;
  filterQ: number;
}

export const synthPresets: Record<DreamSynthPreset, SynthPresetConfig> = {
  'music-box': {
    attack: 0.005,
    release: 0.9,
    filterFrequency: 1800,
    filterQ: 3,
  },
  'soft-rhodes': {
    attack: 0.02,
    release: 1.4,
    filterFrequency: 1200,
    filterQ: 2,
  },
  'dream-pad': {
    attack: 0.08,
    release: 2.4,
    filterFrequency: 900,
    filterQ: 1,
  },
};
