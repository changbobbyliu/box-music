import { useThemeColor } from 'heroui-native/hooks';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { isAndroid } from '../platform';

const screenEdges = isAndroid ? undefined : (['left', 'right'] as const);

/** The child owns scrolling and, on iOS, automatic vertical and keyboard insets. */
export function Screen({ children }: { children: ReactNode }) {
  const backgroundColor = useThemeColor('background');
  const content = (
    <SafeAreaView edges={screenEdges} style={{ flex: 1, backgroundColor }}>
      {children}
    </SafeAreaView>
  );

  if (!isAndroid) return content;

  // Measure below any native header so Android only pads for the remaining system bars.
  return (
    <KeyboardAvoidingView behavior="padding" className="bg-background flex-1">
      <SafeAreaProvider>{content}</SafeAreaProvider>
    </KeyboardAvoidingView>
  );
}
