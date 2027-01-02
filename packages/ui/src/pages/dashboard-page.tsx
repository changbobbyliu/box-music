import { Button } from 'heroui-native/button';
import { Typography } from 'heroui-native/text';

import { NowPlayingCard, type NowPlayingCardProps } from '../molecules/now-playing-card';
import { Section } from '../molecules/section';
import { ThemePicker } from '../molecules/theme-picker';
import { PlaylistGrid, type PlaylistGridProps } from '../organisms/playlist-grid';
import { type Stat, StatsGrid } from '../organisms/stats-grid';
import { DashboardTemplate } from '../templates/dashboard-template';

export type DashboardPageProps = PlaylistGridProps & {
  userName: string;
  nowPlaying: NowPlayingCardProps;
  stats: Stat[];
  onSignOut: () => void;
};

export function DashboardPage({
  userName,
  nowPlaying,
  stats,
  onSignOut,
  ...playlistProps
}: DashboardPageProps) {
  return (
    <DashboardTemplate>
      <Typography color="muted">Welcome back, {userName}</Typography>
      <NowPlayingCard {...nowPlaying} />
      <StatsGrid stats={stats} />
      <Section title="Top Playlists">
        <PlaylistGrid {...playlistProps} />
      </Section>
      <Section title="Appearance">
        <ThemePicker />
      </Section>
      <Button testID="sign-out" variant="danger-soft" className="self-start" onPress={onSignOut}>
        <Button.Label>Sign out</Button.Label>
      </Button>
    </DashboardTemplate>
  );
}
