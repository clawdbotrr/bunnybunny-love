interface CoverSeedStyle {
  accent: string;
  secondary: string;
  angle: string;
  pattern: 'dots' | 'stripes' | 'halo';
}

const palette = [
  ['#ef8faa', '#f2c873'],
  ['#8bc7b3', '#f5b0c4'],
  ['#cfa7ff', '#ffc58f'],
  ['#90c8f6', '#ffc8d9'],
];

const hashSeed = (seed: string) =>
  seed.split('').reduce((total, character) => total + character.charCodeAt(0), 0);

export const getCoverSeedStyle = (seed?: string | null): CoverSeedStyle => {
  const hash = hashSeed(seed ?? 'bunny');
  const [accent, secondary] = palette[hash % palette.length];
  const angle = `${(hash * 37) % 180}deg`;
  const patternIndex = hash % 3;

  return {
    accent,
    secondary,
    angle,
    pattern: patternIndex === 0 ? 'dots' : patternIndex === 1 ? 'stripes' : 'halo',
  };
};
