import { DashboardPage, THEME_CHOICES, useAppTheme } from '@boobareth/ui';
import { Stack } from 'expo-router';
import { useState } from 'react';
import { NOW_PLAYING_TITLE, PLAYLISTS, STATS } from '~mobile/sample-data';
import { useSession } from '~mobile/session';

export default function HomeRoute() {
  const { user, signOut } = useSession();
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedId, setSelectedId] = useState<string>();

  return (
    <>
      <DashboardPage
        userName={user?.name ?? ''}
        nowPlaying={{
          title: NOW_PLAYING_TITLE,
          isPlaying,
          onPress: () => setIsPlaying((playing) => !playing),
        }}
        stats={STATS}
        playlists={PLAYLISTS}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onSignOut={signOut}
      />
      {process.env.EXPO_OS === 'ios' && <HomeToolbar onSignOut={signOut} />}
    </>
  );
}

/** Native bar items, so iOS can move them to the side bar on iPhone Duo. */
function HomeToolbar({ onSignOut }: { onSignOut: () => void }) {
  const { choice, setTheme } = useAppTheme();
  return (
    <Stack.Toolbar placement="right">
      <Stack.Toolbar.Menu icon="paintpalette" title="Theme" accessibilityLabel="Theme">
        {THEME_CHOICES.map(({ value, label }) => (
          <Stack.Toolbar.MenuAction
            key={value}
            isOn={value === choice}
            onPress={() => setTheme(value)}
          >
            {label}
          </Stack.Toolbar.MenuAction>
        ))}
      </Stack.Toolbar.Menu>
      <Stack.Toolbar.Button
        icon="rectangle.portrait.and.arrow.right"
        accessibilityLabel="Sign out"
        onPress={onSignOut}
      />
    </Stack.Toolbar>
  );
}
