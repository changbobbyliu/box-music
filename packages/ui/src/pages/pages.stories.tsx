import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';

import { getSampleStats, resolveSubmit, SAMPLE_PLAYLISTS } from '../story-data';
import { AuthPage } from './auth-page';
import { DashboardPage, type DashboardPageProps } from './dashboard-page';

const meta = { title: 'Pages', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

function DashboardDemo({ playlists }: Pick<DashboardPageProps, 'playlists'>) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedId, setSelectedId] = useState<string>();
  return (
    <DashboardPage
      userName="Chang"
      nowPlaying={{ title: 'Autophagy', isPlaying, onPress: () => setIsPlaying(!isPlaying) }}
      stats={getSampleStats(playlists)}
      playlists={playlists}
      selectedId={selectedId}
      onSelect={setSelectedId}
      onSignOut={() => {}}
    />
  );
}

export const Auth: Story = {
  render: () => <AuthPage onSignIn={resolveSubmit} onSignUp={resolveSubmit} />,
};

export const Dashboard: Story = { render: () => <DashboardDemo playlists={SAMPLE_PLAYLISTS} /> };

export const DashboardEmpty: Story = { render: () => <DashboardDemo playlists={[]} /> };
