import type { ThemeName } from 'uniwind';

export type ThemeChoice = ThemeName | 'system';

type ThemeInfo = { label: string; scheme: 'light' | 'dark' };

export const THEMES: Record<ThemeName, ThemeInfo> = {
  light: { label: 'Light', scheme: 'light' },
  dark: { label: 'Dark', scheme: 'dark' },
  ocean: { label: 'Ocean', scheme: 'dark' },
  sunset: { label: 'Sunset', scheme: 'light' },
};

const names = Object.keys(THEMES) as ThemeName[];

// Uniwind registers light and dark automatically.
export const EXTRA_THEMES = names.filter((name) => name !== 'light' && name !== 'dark');

export const THEME_CHOICES: { value: ThemeChoice; label: string }[] = [
  { value: 'system', label: 'System' },
  ...names.map((value) => ({ value, label: THEMES[value].label })),
];
