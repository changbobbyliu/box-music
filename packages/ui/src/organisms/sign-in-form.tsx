import { Button } from 'heroui-native/button';
import { useRef, useState } from 'react';
import { type TextInputInstance, View } from 'react-native';

import { FormField } from '../molecules/form-field';
import { FormMessage } from '../molecules/form-message';
import { useSubmit } from './use-submit';
import { validateEmail, validatePassword } from './validate';

export type SignInValues = { email: string; password: string };

export type SignInFormProps = {
  /** Throw an Error to show its message above the button. */
  onSubmit: (values: SignInValues) => Promise<void>;
};

export function SignInForm({ onSubmit }: SignInFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const passwordRef = useRef<TextInputInstance>(null);
  const errors = { email: validateEmail(email), password: validatePassword(password) };
  const form = useSubmit(errors, () => onSubmit({ email: email.trim(), password }));

  return (
    <View testID="sign-in-form" className="gap-4">
      <FormField
        testID="sign-in-email"
        label="Email"
        isRequired
        value={email}
        onChangeText={setEmail}
        error={form.showErrors ? errors.email : undefined}
        placeholder="you@example.com"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        textContentType="username"
        autoComplete="email"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <FormField
        ref={passwordRef}
        testID="sign-in-password"
        label="Password"
        isRequired
        value={password}
        onChangeText={setPassword}
        error={form.showErrors ? errors.password : undefined}
        placeholder="At least 8 characters"
        secureTextEntry
        textContentType="password"
        autoComplete="current-password"
        returnKeyType="go"
        onSubmitEditing={form.submit}
      />
      <FormMessage message={form.submitError} />
      <Button testID="sign-in-submit" onPress={form.submit} isDisabled={form.isSubmitting}>
        <Button.Label>{form.isSubmitting ? 'Signing in…' : 'Sign in'}</Button.Label>
      </Button>
    </View>
  );
}
