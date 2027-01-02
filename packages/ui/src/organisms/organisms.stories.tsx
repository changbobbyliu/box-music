import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';

import { getSampleStats, rejectSubmit, resolveSubmit, SAMPLE_PLAYLISTS } from '../story-data';
import { AuthPanel } from './auth-panel';
import { PlaylistGrid } from './playlist-grid';
import { StatsGrid } from './stats-grid';

const meta = { title: 'Organisms' } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Auth: Story = {
  render: () => <AuthPanel onSignIn={resolveSubmit} onSignUp={resolveSubmit} />,
};

/** Submit any valid values to see the error. */
export const AuthRejected: Story = {
  render: () => <AuthPanel onSignIn={rejectSubmit} onSignUp={rejectSubmit} />,
};

export const Playlists: Story = {
  render: function PlaylistsDemo() {
    const [selectedId, setSelectedId] = useState('2');

    return (
      <PlaylistGrid playlists={SAMPLE_PLAYLISTS} selectedId={selectedId} onSelect={setSelectedId} />
    );
  },
};

export const PlaylistsEmpty: Story = {
  render: () => <PlaylistGrid playlists={[]} onSelect={() => {}} />,
};

export const Stats: Story = {
  render: () => <StatsGrid stats={getSampleStats(SAMPLE_PLAYLISTS)} />,
};
