import '../global.css';

import { UIProvider, useAppTheme, useThemeColor } from '@boobareth/ui';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { SessionProvider, useSession } from '~mobile/session';

export default function RootLayout() {
  return (
    <UIProvider>
      <SessionProvider>
        <RootStack />
      </SessionProvider>
    </UIProvider>
  );
}

function RootStack() {
  const { user } = useSession();
  const { isDark } = useAppTheme();
  const [background, foreground, accent] = useThemeColor(['background', 'foreground', 'accent']);
  const base = isDark ? DarkTheme : DefaultTheme;

  return (
    <ThemeProvider
      value={{
        ...base,
        colors: {
          ...base.colors,
          background,
          card: background,
          text: foreground,
          primary: accent,
        },
      }}
    >
      <Stack screenOptions={{ statusBarStyle: isDark ? 'light' : 'dark' }}>
        <Stack.Protected guard={user != null}>
          <Stack.Screen name="index" options={{ title: 'Home' }} />
        </Stack.Protected>
        <Stack.Protected guard={user == null}>
          <Stack.Screen name="auth" options={{ headerShown: false, animation: 'fade' }} />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}
