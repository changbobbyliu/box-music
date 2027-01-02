import type { Playlist } from './organisms/playlist-grid';
import type { Stat } from './organisms/stats-grid';

// Sample values for stories only; not exported from the package.
export const SAMPLE_PLAYLISTS: Playlist[] = [
  { id: '1', name: 'My Playlist', trackCount: 2 },
  { id: '2', name: 'Morning Focus', trackCount: 18 },
  { id: '3', name: 'Evening Walk', trackCount: 24 },
  { id: '4', name: 'Articles to Listen To', trackCount: 11 },
];

export function getSampleStats(playlists: Playlist[]): Stat[] {
  return [
    { icon: 'music', value: '128', label: 'Tracks' },
    { icon: 'playlist', value: String(playlists.length), label: 'Playlists' },
    { icon: 'clock', value: '14 h', label: 'This week' },
    { icon: 'heart', value: '36', label: 'Favorites' },
  ];
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const resolveSubmit = () => wait(600);

export async function rejectSubmit() {
  await wait(4000);
  throw new Error('Invalid email or password');
}
