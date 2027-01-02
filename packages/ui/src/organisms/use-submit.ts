import { useState } from 'react';

type FieldErrors = Record<string, string | undefined>;

/** Shows field errors after the first submit, and keeps the entered values if submitting fails. */
export function useSubmit(errors: FieldErrors, onSubmit: () => Promise<void>) {
  const [showErrors, setShowErrors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>();

  async function submit() {
    if (isSubmitting) return;
    setShowErrors(true);
    setSubmitError(undefined);
    if (Object.values(errors).some(Boolean)) return;

    setIsSubmitting(true);
    try {
      await onSubmit();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return { showErrors, isSubmitting, submitError, submit };
}
