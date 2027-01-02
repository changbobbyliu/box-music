import { Typography } from 'heroui-native/text';

/** Form-level error, announced by screen readers when it appears. */
export function FormMessage({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <Typography
      testID="form-message"
      type="body-sm"
      className="text-danger"
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      selectable
    >
      {message}
    </Typography>
  );
}
