import type { AfterglowCopy } from './types';

export const afterglowCopy: AfterglowCopy = {
  eyebrow: 'afterglow',
  title: 'afterglow',
  description: 'A private little shelf for what you kept, and a softer room for replay after dark.',
  emptyState: 'the shelf is still waiting for its first keepsake',
  playDemo: 'drop the needle',
  stopDemo: 'needle rests',
  linerNotes: 'quiet sleeve notes',
  latestLabel: 'newest first',
  emptyHint: 'what you keep safe will settle here',
  lyricTypeLabel: 'lyric sleeve',
  demoTypeLabel: 'demo disc',
  linkedLyricLabel: 'linked lyric',
  linkedLyricPreviewLabel: 'a folded note tucked beside it',
  visibility: {
    public: 'on display',
    private: 'kept hidden',
  },
  publicShelf: {
    live: 'curated from the open shelf',
    fallback: 'a gentle preview while the real shelf is still quiet',
  },
  roleView: {
    guest: 'public picks',
    member: 'my library',
    owner: 'owner view',
  },
  sectionTitle: {
    guest: 'featured shelf',
    member: 'my shelf',
    owner: 'all shelves',
  },
  showcase: [
    {
      id: 'afterglow-01',
      entryType: 'lyric',
      title: 'lyric drop',
      note: 'liner notes',
      visibility: 'private',
    },
    {
      id: 'afterglow-02',
      entryType: 'demo',
      title: 'demo bubble',
      note: 'drop the needle',
      visibility: 'public',
    },
    {
      id: 'afterglow-03',
      entryType: 'lyric',
      title: 'lyric drop',
      note: 'liner notes',
      visibility: 'private',
    },
  ],
};
