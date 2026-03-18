import type { AfterglowCopy } from './types';

export const afterglowCopy: AfterglowCopy = {
  eyebrow: 'afterglow',
  title: 'afterglow',
  description: 'A shelf for saved traces and quiet playback controls.',
  emptyState: 'an empty shelf, waiting for a melody',
  playDemo: 'drop the needle',
  stopDemo: 'needle rests',
  linerNotes: 'liner notes',
  latestLabel: 'latest first',
  emptyHint: 'kept safe will appear here',
  lyricTypeLabel: 'lyric sleeve',
  demoTypeLabel: 'demo disc',
  linkedLyricLabel: 'linked lyric',
  linkedLyricPreviewLabel: 'opens beside this demo',
  visibility: {
    public: 'on display',
    private: 'kept hidden',
  },
  publicShelf: {
    live: 'curated from the open shelf',
    fallback: 'a gentle preview while the shelf is still empty',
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
