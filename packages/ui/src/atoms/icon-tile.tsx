import { View } from 'react-native';

import { Icon, type IconName } from './icon';

/** Icon on a soft accent square, used where artwork would go. */
export function IconTile({ name }: { name: IconName }) {
  return (
    <View
      className="bg-accent-soft size-12 items-center justify-center rounded-xl"
      style={{ borderCurve: 'continuous' }}
    >
      <Icon name={name} size={22} color="accent" />
    </View>
  );
}
