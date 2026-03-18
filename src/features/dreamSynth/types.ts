export type DreamSynthInputMode = 'touch' | 'camera';
export type DreamSynthPreset = 'music-box' | 'soft-rhodes' | 'dream-pad';
export type DreamSynthScaleName = 'major-pentatonic' | 'maj7-arpeggio' | 'lydian';

export interface DemoEventPoint {
  time_ms: number;
  note: string;
  velocity: number;
  brightness: number;
  duration_ms: number;
}

export interface DemoParams {
  version: 1;
  theme: 'day' | 'midnight';
  scale: DreamSynthScaleName;
  preset: DreamSynthPreset;
  duration_ms: number;
  input_mode: DreamSynthInputMode;
  linked_lyric_id?: string | null;
  events: DemoEventPoint[];
}

export interface TouchPoint {
  x: number;
  y: number;
}

export interface DreamSynthPlaybackItem {
  note: string;
  velocity: number;
  brightness: number;
  durationMs: number;
  timeMs: number;
}
