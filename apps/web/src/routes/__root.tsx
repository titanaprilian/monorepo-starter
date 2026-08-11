import { createRootRoute, Outlet, redirect } from '@tanstack/react-router';
import { useAuth, useAuthStore } from '@/modules/auth';
import { Shell } from '@/modules/shell';

export const Route = createRootRoute({
  beforeLoad: async ({ location }) => {
    const isPublicRoute =
      location.pathname === '/login' || location.pathname === '/register';

    const store = useAuthStore.getState();
    const token = localStorage.getItem('access_token');

    if (!store.isAuthenticated && token && !store.user) {
      await store.checkAuth();
    }

    const updatedIsAuthenticated = useAuthStore.getState().isAuthenticated;

    if (!isPublicRoute && !updatedIsAuthenticated) {
      throw redirect({
        to: '/login',
      });
    }

    if (isPublicRoute && updatedIsAuthenticated) {
      throw redirect({
        to: '/',
      });
    }
  },
  component: RootComponent,
});

function RootComponent() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Outlet />;
  }

  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}
