import * as Tone from 'tone';
import { synthPresets } from './synthPresets';
import type { DemoParams, DemoEventPoint, DreamSynthPlaybackItem, DreamSynthPreset } from './types';

class DreamSynthEngine {
  private synth: Tone.PolySynth<Tone.Synth> | null = null;
  private filter: Tone.Filter | null = null;
  private started = false;
  private playbackTimeouts: number[] = [];
  private sequenceStopTimeout: number | null = null;

  async init(preset: DreamSynthPreset) {
    if (!this.started) {
      await Tone.start();
      this.started = true;
    }

    if (this.synth && this.filter) {
      this.applyPreset(preset);
      return;
    }

    this.filter = new Tone.Filter(1200, 'lowpass').toDestination();
    this.synth = new Tone.PolySynth(Tone.Synth).connect(this.filter);
    this.applyPreset(preset);
  }

  private applyPreset(preset: DreamSynthPreset) {
    if (!this.synth || !this.filter) {
      return;
    }

    const config = synthPresets[preset];
    this.synth.set({
      envelope: {
        attack: config.attack,
        release: config.release,
      },
    });
    this.filter.frequency.value = config.filterFrequency;
    this.filter.Q.value = config.filterQ;
  }

  playEvent(event: DreamSynthPlaybackItem | DemoEventPoint) {
    if (!this.synth || !this.filter) {
      return;
    }

    const durationSeconds = 'durationMs' in event ? event.durationMs / 1000 : event.duration_ms / 1000;
    const brightness = event.brightness;
    const velocity = event.velocity;
    const note = event.note;

    this.filter.frequency.rampTo(500 + brightness * 2400, 0.05);
    this.synth.triggerAttackRelease(note, durationSeconds, undefined, velocity);
  }

  playSequence(demoParams: DemoParams) {
    this.stop();

    demoParams.events.forEach((event) => {
      const timeoutId = window.setTimeout(() => {
        this.playEvent(event);
      }, event.time_ms);

      this.playbackTimeouts.push(timeoutId);
    });

    this.sequenceStopTimeout = window.setTimeout(() => {
      this.stop();
    }, demoParams.duration_ms + 180);
  }

  stop() {
    this.playbackTimeouts.forEach((timeoutId) => window.clearTimeout(timeoutId));
    this.playbackTimeouts = [];
    if (this.sequenceStopTimeout) {
      window.clearTimeout(this.sequenceStopTimeout);
      this.sequenceStopTimeout = null;
    }
    this.synth?.releaseAll(0);
  }

  async suspend() {
    this.stop();
    const rawContext = Tone.getContext().rawContext as AudioContext;
    await rawContext.suspend();
  }

  dispose() {
    this.stop();
    this.synth?.dispose();
    this.filter?.dispose();
    this.synth = null;
    this.filter = null;
    this.started = false;
  }
}

let engineInstance: DreamSynthEngine | null = null;

export const getDreamSynthEngine = () => {
  if (!engineInstance) {
    engineInstance = new DreamSynthEngine();
  }

  return engineInstance;
};
