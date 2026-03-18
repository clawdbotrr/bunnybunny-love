import type { DemoParams } from '../dreamSynth';

interface PlaybackHaloProps {
  demoParams?: DemoParams | null;
  active: boolean;
  themeMode: 'day' | 'midnight';
}

const getEnergy = (demoParams?: DemoParams | null) => {
  if (!demoParams || demoParams.events.length === 0) {
    return {
      pulse: 0.3,
      sparkle: 0.2,
      density: 3,
    };
  }

  const averageBrightness =
    demoParams.events.reduce((total, event) => total + event.brightness, 0) / demoParams.events.length;
  const averageVelocity =
    demoParams.events.reduce((total, event) => total + event.velocity, 0) / demoParams.events.length;

  return {
    pulse: Math.min(1, averageVelocity),
    sparkle: Math.min(1, averageBrightness),
    density: Math.min(6, Math.max(3, Math.round(demoParams.events.length / 8))),
  };
};

export function PlaybackHalo({ demoParams, active, themeMode }: PlaybackHaloProps) {
  const energy = getEnergy(demoParams);

  return (
    <div
      className={`playback-halo ${active ? 'is-active' : ''} ${themeMode === 'midnight' ? 'is-midnight' : 'is-day'}`}
      style={
        {
          ['--pulse-strength' as string]: energy.pulse.toFixed(2),
          ['--sparkle-strength' as string]: energy.sparkle.toFixed(2),
          ['--sparkle-count' as string]: energy.density,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <span className="playback-halo__orb" />
      <span className="playback-halo__ring" />
      <span className="playback-halo__stars" />
    </div>
  );
}
