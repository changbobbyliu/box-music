const { EXTRA_THEMES } = require('@boobareth/ui/themes');
const { getDefaultConfig } = require('expo/metro-config');
const { withStorybook } = require('@storybook/react-native/metro/withStorybook');
const { withUniwindConfig } = require('uniwind/metro');

// This package runs only as Storybook, so Storybook is always on. Apps import `src/` instead.
const config = withStorybook(getDefaultConfig(__dirname), { enabled: true });

module.exports = withUniwindConfig(config, {
  cssEntryFile: './.rnstorybook/global.css',
  dtsFile: './src/uniwind-types.d.ts',
  extraThemes: EXTRA_THEMES,
});
