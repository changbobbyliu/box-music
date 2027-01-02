import type { ReactNode } from 'react';
import { View } from 'react-native';

import { ScreenScroll } from './screen-scroll';

export type AuthTemplateProps = { brand: ReactNode; form: ReactNode };

/**
 * Brand above the form on narrow windows, beside it on wide ones.
 *
 * Size the columns with widths, not `sm:flex-1`: on Android, `flex` that is removed on fold and
 * added back on unfold leaves the columns uneven.
 */
export function AuthTemplate({ brand, form }: AuthTemplateProps) {
  return (
    <ScreenScroll testID="auth-screen">
      <View className="w-full max-w-5xl grow justify-center self-center p-2 sm:flex-row sm:items-center sm:p-0">
        <View className="w-full p-4 sm:w-1/2 sm:p-6">{brand}</View>
        <View className="w-full p-4 sm:w-1/2 sm:p-6">
          <View className="w-full max-w-md self-center">{form}</View>
        </View>
      </View>
    </ScreenScroll>
  );
}
