import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthStore } from '../store';
import { registerSchema, type RegisterSchema } from '../schema';
import { AuthErrorAlert, useAuthFormState } from './AuthFormShared';

export interface RegisterFormProps {
  onSuccess?: () => void;
}

export function RegisterForm({ onSuccess }: RegisterFormProps) {
  const registerAuth = useAuthStore((state) => state.register);
  const { displayError, isLoadingState, submit } = useAuthFormState(
    registerAuth,
    onSuccess
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const isPending = isSubmitting || isLoadingState;

  return (
    <div className="w-full max-w-md rounded border border-c bg-card p-6 shadow-none">
      <div className="mb-6 space-y-1">
        <h1 className="text-xl font-semibold text-fg">Create an account</h1>
        <p className="text-sm text-muted">
          Enter your details below to create your account
        </p>
      </div>

      <AuthErrorAlert message={displayError} />

      <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-fg mb-1.5"
          >
            Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="John Doe"
            disabled={isPending}
            className="w-full rounded border border-c bg-transparent px-3 py-2 text-sm text-fg placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50"
            {...register('name')}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-500 dark:text-red-400">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-fg mb-1.5"
          >
            Email address
          </label>
          <input
            id="email"
            type="email"
            placeholder="name@example.com"
            disabled={isPending}
            className="w-full rounded border border-c bg-transparent px-3 py-2 text-sm text-fg placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50"
            {...register('email')}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500 dark:text-red-400">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-fg mb-1.5"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            disabled={isPending}
            className="w-full rounded border border-c bg-transparent px-3 py-2 text-sm text-fg placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50"
            {...register('password')}
          />
          {errors.password && (
            <p className="mt-1 text-xs text-red-500 dark:text-red-400">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded bg-primary px-4 py-2 text-sm font-medium text-primary-fg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 transition-colors"
        >
          {isPending ? 'Creating account...' : 'Create account'}
        </button>
      </form>
    </div>
  );
}
