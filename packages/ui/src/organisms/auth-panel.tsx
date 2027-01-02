import { Tabs } from 'heroui-native/tabs';
import { useState } from 'react';

import { SignInForm, type SignInFormProps } from './sign-in-form';
import { SignUpForm, type SignUpFormProps } from './sign-up-form';

export type AuthPanelProps = {
  onSignIn: SignInFormProps['onSubmit'];
  onSignUp: SignUpFormProps['onSubmit'];
};

export function AuthPanel({ onSignIn, onSignUp }: AuthPanelProps) {
  const [tab, setTab] = useState('sign-in');
  return (
    <Tabs value={tab} onValueChange={setTab} className="gap-5">
      <Tabs.List>
        <Tabs.Indicator />
        <Tabs.Trigger testID="auth-tab-sign-in" value="sign-in" className="flex-1">
          <Tabs.Label>Sign in</Tabs.Label>
        </Tabs.Trigger>
        <Tabs.Trigger testID="auth-tab-sign-up" value="sign-up" className="flex-1">
          <Tabs.Label>Sign up</Tabs.Label>
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="sign-in">
        <SignInForm onSubmit={onSignIn} />
      </Tabs.Content>
      <Tabs.Content value="sign-up">
        <SignUpForm onSubmit={onSignUp} />
      </Tabs.Content>
    </Tabs>
  );
}
