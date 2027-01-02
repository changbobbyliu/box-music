import { PressableFeedback } from 'heroui-native/pressable-feedback';
import { Surface } from 'heroui-native/surface';
import { Typography } from 'heroui-native/text';
import { View } from 'react-native';

import { IconTile } from '../atoms/icon-tile';

export type PlaylistCardProps = {
  name: string;
  trackCount: number;
  isSelected?: boolean;
  onPress: () => void;
};

export function PlaylistCard({ name, trackCount, isSelected = false, onPress }: PlaylistCardProps) {
  const tracks = `${trackCount} ${trackCount === 1 ? 'track' : 'tracks'}`;
  return (
    <Surface asChild className="rounded-2xl p-3">
      <PressableFeedback
        accessibilityRole="radio"
        accessibilityLabel={`${name}, ${tracks}`}
        aria-checked={isSelected}
        onPress={onPress}
        className={`flex-row items-center gap-3 border-2 ${
          isSelected ? 'border-accent' : 'border-transparent'
        }`}
      >
        <IconTile name="playlist" />
        <View className="min-w-0 flex-1">
          <Typography weight="medium" numberOfLines={2}>
            {name}
          </Typography>
          <Typography type="body-sm" color="muted">
            {tracks}
          </Typography>
        </View>
      </PressableFeedback>
    </Surface>
  );
}
