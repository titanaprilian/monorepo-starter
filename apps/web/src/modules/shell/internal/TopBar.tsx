import { Bell, Menu } from 'lucide-react';
import { LogoutButton } from '@/modules/auth';

export interface TopBarProps {
  onOpenMobile: () => void;
  onToggleTheme: () => void;
  userEmail?: string | null;
}

export function TopBar({
  onOpenMobile,
  onToggleTheme,
  userEmail,
}: TopBarProps) {
  return (
    <header className="h-14 border-b border-c bg-card flex items-center gap-3 px-4 sticky top-0 z-20">
      <button
        onClick={onOpenMobile}
        type="button"
        aria-label="Open menu"
        className="md:hidden text-muted hover:text-current cursor-pointer"
      >
        <Menu size={18} strokeWidth={2} />
      </button>

      <div className="text-xs mono text-muted hidden sm:block">
        workspace / <span className="text-current">dashboard</span>
      </div>

      <div className="relative ml-2 hidden sm:block max-w-xs w-full">
        <input
          placeholder="Search…"
          className="w-full pl-3 pr-3 py-1.5 rounded border border-c bg-transparent text-xs mono focus:outline-none focus:border-primary"
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative text-muted hover:text-current cursor-pointer"
        >
          <Bell size={18} strokeWidth={2} />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-primary" />
        </button>

        <button
          onClick={onToggleTheme}
          type="button"
          className="text-xs px-2 py-1 rounded border border-c text-muted mono cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition"
        >
          theme
        </button>

        {userEmail && (
          <span className="text-xs mono text-muted hidden md:inline-block border-l border-c pl-3">
            {userEmail}
          </span>
        )}

        <LogoutButton />
      </div>
    </header>
  );
}
