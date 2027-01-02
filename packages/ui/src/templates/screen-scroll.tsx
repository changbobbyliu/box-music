import type { ReactNode } from 'react';
import { ScrollView } from 'react-native';

import { Screen } from './screen';

/** For bounded content. Long lists should render directly inside Screen. */
export function ScreenScroll({ testID, children }: { testID?: string; children: ReactNode }) {
  return (
    <Screen>
      <ScrollView
        testID={testID}
        className="flex-1"
        contentContainerClassName="grow"
        contentInsetAdjustmentBehavior="automatic"
        automaticallyAdjustKeyboardInsets
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </Screen>
  );
}
