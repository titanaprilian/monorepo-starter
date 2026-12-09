import { Link } from '@tanstack/react-router';

interface SidebarUserFooterProps {
  user: { name?: string | null; email?: string | null } | null;
  collapsed?: boolean;
  onNavigate?: () => void;
}

export function SidebarUserFooter({
  user,
  collapsed = false,
  onNavigate,
}: SidebarUserFooterProps) {
  return (
    <div className="p-3 border-t border-c">
      <Link
        to="/profile"
        onClick={onNavigate}
        className="flex items-center gap-3 px-2 py-2 rounded-sm hover-bg transition-colors"
      >
        <img
          src="https://i.pravatar.cc/32?img=12"
          alt="User avatar"
          className="w-8 h-8 rounded-full shrink-0"
        />
        {!collapsed && (
          <div className="leading-tight overflow-hidden">
            <div className="text-sm font-medium truncate">
              {user?.name ?? user?.email?.split('@')[0] ?? 'User Name'}
            </div>
            <div className="text-xs text-muted truncate">
              {user?.email ?? 'user@email.com'}
            </div>
          </div>
        )}
      </Link>
    </div>
  );
}
