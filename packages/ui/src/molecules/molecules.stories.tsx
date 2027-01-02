import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { FormField } from './form-field';
import { FormMessage } from './form-message';
import { NowPlayingCard } from './now-playing-card';
import { PlaylistCard } from './playlist-card';
import { StatCard } from './stat-card';

const LONG_NAME = 'A very long name that has to wrap onto a second line and then gets cut off';
const noop = () => {};

const meta = { title: 'Molecules' } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const FormFields: Story = {
  render: () => (
    <View className="gap-4">
      <FormField label="Email" placeholder="you@example.com" />
      <FormField label="Email (read-only)" readOnly value="you@example.com" />
      <FormField label="Email (disabled)" isDisabled value="you@example.com" />
      <FormField label="Email" isRequired error="Enter a valid email address" />
      <FormMessage message="Invalid email or password" />
    </View>
  ),
};

export const NowPlaying: Story = {
  render: () => (
    <View className="gap-4">
      <NowPlayingCard title="Autophagy" isPlaying={false} onPress={noop} />
      <NowPlayingCard title={LONG_NAME} isPlaying onPress={noop} />
    </View>
  ),
};

export const PlaylistCards: Story = {
  render: () => (
    <View accessibilityRole="radiogroup" accessibilityLabel="Playlists" className="gap-4">
      <PlaylistCard name="My Playlist" trackCount={1} onPress={noop} />
      <PlaylistCard name="Selected" trackCount={24} isSelected onPress={noop} />
      <PlaylistCard name={LONG_NAME} trackCount={0} onPress={noop} />
    </View>
  ),
};

export const Stats: Story = {
  render: () => <StatCard icon="music" value="128" label="Tracks" />,
};
