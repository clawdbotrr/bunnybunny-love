import { errorJson } from '../responses/json';

interface DemoEventPoint {
  time_ms: number;
  note: string;
  velocity: number;
  brightness: number;
  duration_ms: number;
}

interface DemoParamsPayload {
  version: 1;
  theme: 'day' | 'midnight';
  scale: string;
  preset: string;
  duration_ms: number;
  input_mode: 'touch' | 'camera';
  linked_lyric_id?: string | null;
  events: DemoEventPoint[];
}

export const parseDemoPayload = (value: unknown): DemoParamsPayload | Response => {
  if (!value || typeof value !== 'object') {
    return errorJson(400, 'Demo payload is missing.', 'invalid_demo_payload');
  }

  const payload = value as DemoParamsPayload;

  if (payload.version !== 1 || !Array.isArray(payload.events) || payload.events.length === 0) {
    return errorJson(400, 'Demo payload structure is invalid.', 'invalid_demo_payload');
  }

  if (payload.duration_ms <= 0 || payload.duration_ms > 12_000) {
    return errorJson(400, 'Demo duration is out of range.', 'invalid_demo_duration');
  }

  return payload;
};
