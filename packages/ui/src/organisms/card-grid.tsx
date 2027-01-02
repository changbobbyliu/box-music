import { Children, type ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';

// Column counts stay even on wide windows so the gap between columns, not a card, sits near the
// middle, where a foldable bends.
const COLUMNS = {
  /** 1 column, then 2, then 4. */
  wide: 'w-full sm:w-1/2 lg:w-1/4',
  /** 2 columns, then 4. */
  compact: 'w-1/2 sm:w-1/4',
} as const;

export type CardGridProps = Pick<ViewProps, 'accessibilityRole' | 'accessibilityLabel'> & {
  density?: keyof typeof COLUMNS;
  children: ReactNode;
};

export function CardGrid({ density = 'wide', children, ...accessibilityProps }: CardGridProps) {
  return (
    <View className="-m-1.5 flex-row flex-wrap" {...accessibilityProps}>
      {Children.map(children, (child) => {
        if (child == null) return null;
        return <View className={`p-1.5 ${COLUMNS[density]}`}>{child}</View>;
      })}
    </View>
  );
}
