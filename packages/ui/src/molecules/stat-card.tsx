import { Surface } from 'heroui-native/surface';
import { Typography } from 'heroui-native/text';
import { View } from 'react-native';

import { Icon, type IconName } from '../atoms/icon';

export type StatCardProps = {
  icon: IconName;
  value: string;
  label: string;
};

export function StatCard({ icon, value, label }: StatCardProps) {
  return (
    <Surface accessible accessibilityLabel={`${label}: ${value}`} className="gap-2 rounded-2xl">
      <Icon name={icon} color="accent" />
      <View>
        <Typography type="h4" style={{ fontVariant: ['tabular-nums'] }}>
          {value}
        </Typography>
        <Typography type="body-sm" color="muted">
          {label}
        </Typography>
      </View>
    </Surface>
  );
}
