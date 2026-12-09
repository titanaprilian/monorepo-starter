import React from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useAuthStore } from '../store';

export function useAuthFormState<T>(
  action: (values: T) => Promise<boolean>,
  onSuccess?: () => void
) {
  const navigate = useNavigate();
  const authError = useAuthStore((state) => state.error);
  const isLoadingState = useAuthStore((state) => state.isLoading);
  const [localError, setLocalError] = React.useState<string | null>(null);

  const submit = async (values: T) => {
    setLocalError(null);
    const success = await action(values);
    if (!success) {
      return;
    }
    if (onSuccess) {
      onSuccess();
    } else {
      navigate({ to: '/' });
    }
  };

  return {
    displayError: localError || authError,
    isLoadingState,
    submit,
  };
}

export function AuthErrorAlert({ message }: { message: string | null }) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="alert"
      className="mb-4 rounded border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400"
    >
      {message}
    </div>
  );
}
