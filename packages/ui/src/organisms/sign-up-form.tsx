import { Button } from 'heroui-native/button';
import { useRef, useState } from 'react';
import { type TextInputInstance, View } from 'react-native';

import { FormField } from '../molecules/form-field';
import { FormMessage } from '../molecules/form-message';
import { useSubmit } from './use-submit';
import { validateEmail, validatePassword } from './validate';

export type SignUpValues = { name: string; email: string; password: string };

export type SignUpFormProps = {
  /** Throw an Error to show its message above the button. */
  onSubmit: (values: SignUpValues) => Promise<void>;
};

export function SignUpForm({ onSubmit }: SignUpFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const errors = { email: validateEmail(email), password: validatePassword(password) };
  const form = useSubmit(errors, () =>
    onSubmit({ name: name.trim(), email: email.trim(), password }),
  );

  return (
    <View testID="sign-up-form" className="gap-4">
      <FormField
        testID="sign-up-name"
        label="Name"
        value={name}
        onChangeText={setName}
        placeholder="Optional"
        autoCorrect={false}
        textContentType="name"
        autoComplete="name"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
      />
      <FormField
        ref={emailRef}
        testID="sign-up-email"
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
        testID="sign-up-password"
        label="Password"
        isRequired
        value={password}
        onChangeText={setPassword}
        error={form.showErrors ? errors.password : undefined}
        placeholder="At least 8 characters"
        secureTextEntry
        textContentType="newPassword"
        autoComplete="new-password"
        returnKeyType="go"
        onSubmitEditing={form.submit}
      />
      <FormMessage message={form.submitError} />
      <Button testID="sign-up-submit" onPress={form.submit} isDisabled={form.isSubmitting}>
        <Button.Label>{form.isSubmitting ? 'Creating account…' : 'Create account'}</Button.Label>
      </Button>
    </View>
  );
}
