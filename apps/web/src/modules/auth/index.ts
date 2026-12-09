import { useAuthStore } from './internal/store';
import {
  LoginForm,
  type LoginFormProps,
} from './internal/components/LoginForm';
import { LoginView } from './internal/components/LoginView';
import {
  RegisterForm,
  type RegisterFormProps,
} from './internal/components/RegisterForm';
import {
  registerSchema,
  loginSchema,
  type RegisterSchema,
  type LoginSchema,
} from './internal/schema';

export const useAuth = () => {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);
  const logout = useAuthStore((state) => state.logout);
  const logoutAll = useAuthStore((state) => state.logoutAll);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    checkAuth,
    login,
    register,
    logout,
    logoutAll,
  };
};

export const ensureAuth = async (): Promise<boolean> => {
  const state = useAuthStore.getState();
  if (!state.isAuthenticated && !state.user) {
    await state.checkAuth();
  }
  return useAuthStore.getState().isAuthenticated;
};

import {
  LogoutButton,
  type LogoutButtonProps,
} from './internal/components/LogoutButton';

export {
  LoginForm,
  type LoginFormProps,
  LoginView,
  RegisterForm,
  type RegisterFormProps,
  LogoutButton,
  type LogoutButtonProps,
  registerSchema,
  loginSchema,
  type RegisterSchema,
  type LoginSchema,
};
