import { PressableFeedback } from 'heroui-native/pressable-feedback';
import { Surface } from 'heroui-native/surface';
import { Typography } from 'heroui-native/text';
import { View } from 'react-native';

import { Icon } from '../atoms/icon';
import { IconTile } from '../atoms/icon-tile';

export type NowPlayingCardProps = {
  title: string;
  isPlaying: boolean;
  onPress: () => void;
};

export function NowPlayingCard({ title, isPlaying, onPress }: NowPlayingCardProps) {
  const status = isPlaying ? 'Now playing' : 'Tap to resume';
  return (
    <Surface asChild className="rounded-2xl p-3">
      <PressableFeedback
        testID="now-playing-card"
        accessibilityRole="button"
        accessibilityLabel={`${title}. ${status}`}
        onPress={onPress}
        className="flex-row items-center gap-3"
      >
        <IconTile name={isPlaying ? 'music' : 'play'} />
        <View className="min-w-0 flex-1">
          <Typography weight="semibold" numberOfLines={2}>
            {title}
          </Typography>
          <Typography type="body-sm" color="muted">
            {status}
          </Typography>
        </View>
        <Icon name="chevron" size={16} color="muted" />
      </PressableFeedback>
    </Surface>
  );
}
