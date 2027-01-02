import { Appearance } from 'react-native';
import { Uniwind, useUniwind } from 'uniwind';

import { type ThemeChoice, THEMES } from './theme-config';

export function setAppTheme(choice: ThemeChoice) {
  Uniwind.setTheme(choice);
  if (choice === 'system') return;

  // Uniwind handles light and dark itself. Match native controls to custom themes.
  const { scheme } = THEMES[choice];
  if (choice !== scheme) Appearance.setColorScheme?.(scheme);
}

export function useAppTheme() {
  const { theme, hasAdaptiveThemes } = useUniwind();
  const choice: ThemeChoice = hasAdaptiveThemes ? 'system' : theme;

  return { theme, choice, isDark: THEMES[theme].scheme === 'dark', setTheme: setAppTheme };
}
