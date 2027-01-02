import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { type ThemeColor, useThemeColor } from 'heroui-native/hooks';
import { View } from 'react-native';
import { LocalSvg } from 'react-native-svg/css';

const logo = require('../../assets/logo.svg');

// SF Symbols on iOS, Material Symbols elsewhere.
const SYMBOLS = {
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  chevron: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  clock: { ios: 'clock', android: 'schedule', web: 'schedule' },
  heart: { ios: 'heart', android: 'favorite', web: 'favorite' },
  music: { ios: 'music.note', android: 'music_note', web: 'music_note' },
  play: { ios: 'play.circle', android: 'play_circle', web: 'play_circle' },
  playlist: { ios: 'music.note.list', android: 'queue_music', web: 'queue_music' },
} satisfies Record<string, SymbolViewProps['name']>;

export type IconName = keyof typeof SYMBOLS | 'logo';

export const ICON_NAMES = [...Object.keys(SYMBOLS), 'logo'].sort() as IconName[];

export type IconProps = {
  name: IconName;
  size?: number;
  color?: ThemeColor;
};

/** Decorative: give the parent control an accessibility label instead. */
export function Icon({ name, size = 20, color = 'foreground' }: IconProps) {
  const tintColor = useThemeColor(color);

  if (name === 'logo') {
    // Reserve space while LocalSvg loads. Only the fill changes with the theme.
    return (
      <View aria-hidden style={{ width: size, height: size }}>
        <LocalSvg asset={logo} width={size} height={size} fill={tintColor} />
      </View>
    );
  }

  return (
    <SymbolView
      name={SYMBOLS[name]}
      size={size}
      tintColor={tintColor}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    />
  );
}
