import { FieldError } from 'heroui-native/field-error';
import { Input, type InputProps } from 'heroui-native/input';
import { Label } from 'heroui-native/label';
import { TextField } from 'heroui-native/text-field';
import type { ComponentProps } from 'react';

export type FormFieldProps = Omit<InputProps, 'isInvalid' | 'editable'> & {
  label: string;
  error?: string;
  isRequired?: boolean;
  ref?: ComponentProps<typeof Input>['ref'];
};

export function FormField({
  label,
  error,
  isRequired,
  isDisabled,
  readOnly,
  ...inputProps
}: FormFieldProps) {
  return (
    <TextField isRequired={isRequired} isInvalid={error != null} isDisabled={isDisabled}>
      <Label>{label}</Label>
      <Input accessibilityLabel={label} {...inputProps} readOnly={isDisabled || readOnly} />
      <FieldError>{error}</FieldError>
    </TextField>
  );
}
