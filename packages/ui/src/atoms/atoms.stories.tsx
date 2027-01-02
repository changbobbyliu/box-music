import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { Icon, ICON_NAMES } from './icon';
import { IconTile } from './icon-tile';

const meta = { title: 'Atoms' } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Icons: Story = {
  render: () => (
    <View className="flex-row flex-wrap gap-4">
      {ICON_NAMES.map((name) => (
        <Icon key={name} name={name} size={28} />
      ))}
    </View>
  ),
};

export const IconTiles: Story = {
  render: () => (
    <View className="flex-row flex-wrap gap-4">
      {ICON_NAMES.map((name) => (
        <IconTile key={name} name={name} />
      ))}
    </View>
  ),
};
