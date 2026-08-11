import { renderWithProviders, screen } from '../../utils';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { Shell } from '@/modules/shell';
import { useUIStore } from '@/store/uiStore';

vi.mock('@tanstack/react-router', () => ({
  Link: ({
    children,
    to,
    className,
    onClick,
  }: {
    children: React.ReactNode;
    to: string;
    className?: string;
    onClick?: () => void;
  }) => (
    <a href={to} className={className} onClick={onClick}>
      {children}
    </a>
  ),
  useNavigate: () => vi.fn(),
}));

describe('Shell layout component', () => {
  beforeEach(() => {
    useUIStore.setState({ theme: 'light', sidebarCollapsed: false });
  });

  it('renders children content within Shell layout', () => {
    renderWithProviders(
      <Shell>
        <div data-testid="test-child">Hello Dashboard</div>
      </Shell>
    );

    expect(screen.getByTestId('test-child')).toBeInTheDocument();
    expect(screen.getByText('Hello Dashboard')).toBeInTheDocument();
    expect(screen.getAllByText('monoRepo').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Dashboard').length).toBeGreaterThan(0);
  });

  it('toggles sidebar collapse state when collapse button is clicked', async () => {
    const { user } = renderWithProviders(
      <Shell>
        <div>Content</div>
      </Shell>
    );

    const toggleBtn = screen.getByRole('button', { name: /toggle sidebar/i });
    expect(useUIStore.getState().sidebarCollapsed).toBe(false);

    await user.click(toggleBtn);
    expect(useUIStore.getState().sidebarCollapsed).toBe(true);

    await user.click(toggleBtn);
    expect(useUIStore.getState().sidebarCollapsed).toBe(false);
  });

  it('toggles theme when theme button in header is clicked', async () => {
    const { user } = renderWithProviders(
      <Shell>
        <div>Content</div>
      </Shell>
    );

    const themeButton = screen.getByRole('button', { name: /theme/i });
    expect(useUIStore.getState().theme).toBe('light');

    await user.click(themeButton);
    expect(useUIStore.getState().theme).toBe('dark');

    await user.click(themeButton);
    expect(useUIStore.getState().theme).toBe('light');
  });

  it('toggles mobile slideover when hamburger button is clicked', async () => {
    const { user } = renderWithProviders(
      <Shell>
        <div>Content</div>
      </Shell>
    );

    const openMenuBtn = screen.getByRole('button', { name: /open menu/i });
    await user.click(openMenuBtn);

    const closeMenuBtn = screen.getByRole('button', { name: /close menu/i });
    expect(closeMenuBtn).toBeInTheDocument();

    await user.click(closeMenuBtn);
  });
});
