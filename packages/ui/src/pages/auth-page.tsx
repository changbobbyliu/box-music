import { Typography } from 'heroui-native/text';
import { View } from 'react-native';

import { Icon } from '../atoms/icon';
import { ThemePicker } from '../molecules/theme-picker';
import { AuthPanel, type AuthPanelProps } from '../organisms/auth-panel';
import { AuthTemplate } from '../templates/auth-template';

export type AuthPageProps = AuthPanelProps;

export function AuthPage(props: AuthPageProps) {
  return (
    <AuthTemplate
      brand={
        <View className="gap-4">
          <Icon name="logo" size={64} />
          <View className="gap-1">
            <Typography.Heading type="h2">Box Music</Typography.Heading>
            <Typography color="muted">Your library, on every screen you own.</Typography>
          </View>
          <ThemePicker />
        </View>
      }
      form={<AuthPanel {...props} />}
    />
  );
}
