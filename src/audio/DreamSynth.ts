import * as Tone from 'tone';

const DREAM_SCALE = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5'] as const;

class DreamSynth {
  private synth: Tone.PolySynth<Tone.Synth> | null = null;
  private filter: Tone.Filter | null = null;
  private reverb: Tone.Reverb | null = null;
  private started = false;
  private lastTriggerAt = 0;

  async init() {
    if (!this.started) {
      await Tone.start();
      this.started = true;
    }

    if (this.synth && this.filter && this.reverb) {
      return;
    }

    this.filter = new Tone.Filter({
      type: 'lowpass',
      frequency: 1800,
      rolloff: -24,
      Q: 1.2,
    });
    this.reverb = new Tone.Reverb({
      decay: 6.4,
      wet: 0.38,
      preDelay: 0.05,
    }).toDestination();
    this.synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: {
        type: 'triangle8',
      },
      envelope: {
        attack: 0.02,
        decay: 0.16,
        sustain: 0.34,
        release: 1.8,
      },
    });

    this.synth.connect(this.filter);
    this.filter.connect(this.reverb);
  }

  triggerNote(xRatio: number) {
    if (!this.synth) {
      return;
    }

    const now = performance.now();

    if (now - this.lastTriggerAt < 110) {
      return;
    }

    this.lastTriggerAt = now;
    const safeX = Math.min(1, Math.max(0, xRatio));
    const noteIndex = Math.min(DREAM_SCALE.length - 1, Math.floor(safeX * DREAM_SCALE.length));
    const note = DREAM_SCALE[noteIndex];
    const velocity = 0.45 + safeX * 0.35;

    this.synth.triggerAttackRelease(note, '8n', undefined, velocity);
  }

  updateFilter(yRatio: number) {
    if (!this.filter) {
      return;
    }

    const safeY = Math.min(1, Math.max(0, yRatio));
    const frequency = 400 + (1 - safeY) * 3600;
    this.filter.frequency.rampTo(frequency, 0.08);
  }

  stopAll() {
    this.synth?.releaseAll();
  }
}

let dreamSynthInstance: DreamSynth | null = null;

export function getDreamSynth() {
  if (!dreamSynthInstance) {
    dreamSynthInstance = new DreamSynth();
  }

  return dreamSynthInstance;
}
