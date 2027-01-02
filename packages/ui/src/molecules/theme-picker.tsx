import { Button } from 'heroui-native/button';
import { View } from 'react-native';

import { THEME_CHOICES } from '../theme/theme-config';
import { useAppTheme } from '../theme/use-app-theme';

export function ThemePicker() {
  const { choice, setTheme } = useAppTheme();
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel="Theme"
      className="flex-row flex-wrap gap-2"
    >
      {THEME_CHOICES.map(({ value, label }) => {
        const isSelected = value === choice;
        return (
          <Button
            key={value}
            testID={`theme-${value}`}
            size="sm"
            variant={isSelected ? 'primary' : 'tertiary'}
            accessibilityRole="radio"
            aria-checked={isSelected}
            onPress={() => setTheme(value)}
          >
            <Button.Label>{label}</Button.Label>
          </Button>
        );
      })}
    </View>
  );
}
