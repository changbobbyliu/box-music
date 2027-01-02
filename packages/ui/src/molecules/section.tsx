import { Typography } from 'heroui-native/text';
import type { ReactNode } from 'react';
import { View } from 'react-native';

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="gap-3">
      <Typography.Heading type="h5">{title}</Typography.Heading>
      {children}
    </View>
  );
}
