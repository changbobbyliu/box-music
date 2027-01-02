import type { Playlist, Stat } from '@boobareth/ui';

export const NOW_PLAYING_TITLE = 'Autophagy — literally "self-eating"';

export const PLAYLISTS: Playlist[] = [
  { id: 'my-playlist', name: 'My Playlist', trackCount: 2 },
  { id: 'morning-focus', name: 'Morning Focus', trackCount: 18 },
  { id: 'evening-walk', name: 'Evening Walk', trackCount: 24 },
  { id: 'articles', name: 'Articles to Listen To', trackCount: 11 },
  { id: 'deep-work', name: 'Deep Work', trackCount: 32 },
  { id: 'language', name: 'Language Practice', trackCount: 9 },
  { id: 'road-trip', name: 'Road Trip', trackCount: 27 },
  { id: 'one-more', name: 'One More Time', trackCount: 1 },
];

export const STATS: Stat[] = [
  { icon: 'music', value: '128', label: 'Tracks' },
  { icon: 'playlist', value: String(PLAYLISTS.length), label: 'Playlists' },
  { icon: 'clock', value: '14 h', label: 'This week' },
  { icon: 'heart', value: '36', label: 'Favorites' },
];
