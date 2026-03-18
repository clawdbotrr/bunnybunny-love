import type { DemoEventPoint, DemoParams, DreamSynthInputMode, DreamSynthPreset, DreamSynthScaleName } from './types';

const MIN_GAP_MS = 110;
const MAX_EVENTS = 72;

export const sparseEvents = (events: DemoEventPoint[]) => {
  const filtered: DemoEventPoint[] = [];

  for (const event of events) {
    const previous = filtered[filtered.length - 1];

    if (!previous || event.time_ms - previous.time_ms >= MIN_GAP_MS || event.note !== previous.note) {
      filtered.push(event);
    }
  }

  if (filtered.length <= MAX_EVENTS) {
    return filtered;
  }

  const stride = Math.ceil(filtered.length / MAX_EVENTS);
  return filtered.filter((_, index) => index % stride === 0);
};

export const buildDemoParams = (payload: {
  theme: 'day' | 'midnight';
  scale: DreamSynthScaleName;
  preset: DreamSynthPreset;
  inputMode: DreamSynthInputMode;
  durationMs: number;
  linkedLyricId?: string | null;
  events: DemoEventPoint[];
}): DemoParams => ({
  version: 1,
  theme: payload.theme,
  scale: payload.scale,
  preset: payload.preset,
  duration_ms: payload.durationMs,
  input_mode: payload.inputMode,
  linked_lyric_id: payload.linkedLyricId ?? null,
  events: sparseEvents(payload.events),
});

export const isDemoParams = (value: unknown): value is DemoParams => {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as DemoParams;

  return (
    candidate.version === 1 &&
    typeof candidate.theme === 'string' &&
    typeof candidate.scale === 'string' &&
    typeof candidate.preset === 'string' &&
    typeof candidate.duration_ms === 'number' &&
    typeof candidate.input_mode === 'string' &&
    Array.isArray(candidate.events)
  );
};
