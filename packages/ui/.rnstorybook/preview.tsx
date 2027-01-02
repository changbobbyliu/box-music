import type { Preview } from '@storybook/react-native';
import { StatusBar, View } from 'react-native';

import { ThemePicker } from '../src/molecules/theme-picker';
import { isAndroid } from '../src/platform';
import { ScreenScroll } from '../src/templates/screen-scroll';
import { UIProvider } from '../src/theme/ui-provider';
import { useAppTheme } from '../src/theme/use-app-theme';

/** Android keeps light status bar icons unless told otherwise, so they vanish on a light screen. */
function AutoStatusBar() {
  const { isDark } = useAppTheme();
  return <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />;
}

const preview: Preview = {
  // Screen handles Android insets. An extra top inset offsets keyboard avoidance.
  parameters: { noSafeArea: isAndroid },
  decorators: [
    (Story, { parameters }) => (
      <UIProvider>
        <AutoStatusBar />
        {/* Pages fill the screen; smaller parts get padding and a theme switcher. */}
        {parameters.layout === 'fullscreen' ? (
          <Story />
        ) : (
          <ScreenScroll>
            <View className="gap-6 p-4">
              <ThemePicker />
              <Story />
            </View>
          </ScreenScroll>
        )}
      </UIProvider>
    ),
  ],
};

export default preview;
