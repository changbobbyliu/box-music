import { Typography } from 'heroui-native/text';

import { PlaylistCard } from '../molecules/playlist-card';
import { CardGrid } from './card-grid';

export type Playlist = { id: string; name: string; trackCount: number };

export type PlaylistGridProps = {
  playlists: Playlist[];
  selectedId?: string;
  onSelect: (id: string) => void;
};

export function PlaylistGrid({ playlists, selectedId, onSelect }: PlaylistGridProps) {
  if (playlists.length === 0) {
    return <Typography color="muted">No playlists yet.</Typography>;
  }
  return (
    <CardGrid accessibilityRole="radiogroup" accessibilityLabel="Playlists">
      {playlists.map(({ id, name, trackCount }) => (
        <PlaylistCard
          key={id}
          name={name}
          trackCount={trackCount}
          isSelected={id === selectedId}
          onPress={() => onSelect(id)}
        />
      ))}
    </CardGrid>
  );
}
