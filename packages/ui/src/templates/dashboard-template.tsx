import type { ReactNode } from 'react';
import { View } from 'react-native';

import { ScreenScroll } from './screen-scroll';

/** One column of sections. The grids inside add columns as the window widens. */
export function DashboardTemplate({ children }: { children: ReactNode }) {
  return (
    <ScreenScroll testID="dashboard-screen">
      <View className="w-full max-w-6xl gap-8 self-center p-4 pb-10 sm:p-6">{children}</View>
    </ScreenScroll>
  );
}
