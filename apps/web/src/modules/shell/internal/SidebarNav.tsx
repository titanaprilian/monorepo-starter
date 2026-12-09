import { Link } from '@tanstack/react-router';
import { SidebarUserFooter } from './SidebarUserFooter';
import { ChevronLeft, Layers } from 'lucide-react';
import type { User } from '@repo/contracts';
import { NAV_ITEMS } from './navItems';

export interface SidebarNavProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  user: User | null;
}

export function SidebarNav({
  collapsed,
  onToggleCollapse,
  user,
}: SidebarNavProps) {
  return (
    <aside
      className={`hidden md:flex flex-col bg-sidebar border-r border-c shrink-0 transition-all duration-200 ease-in-out ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Sidebar Header / Logo */}
      <div className="h-14 flex items-center gap-2 px-4 border-b border-c">
        <div className="w-6 h-6 rounded border border-c bg-primary flex items-center justify-center shrink-0">
          <Layers size={12} strokeWidth={2} className="text-primary-fg" />
        </div>
        {!collapsed && (
          <span className="font-semibold text-sm mono whitespace-nowrap">
            monoRepo
          </span>
        )}
        <button
          onClick={onToggleCollapse}
          type="button"
          aria-label="Toggle sidebar"
          className="ml-auto text-muted hover:text-current transition-colors cursor-pointer"
        >
          <ChevronLeft
            size={14}
            strokeWidth={2}
            className={`transition-transform duration-200 ${
              collapsed ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Workspace Breadcrumb */}
      {!collapsed && (
        <div className="px-4 py-2 text-xs mono text-muted border-b border-c">
          workspace / <span className="text-current">default</span>
        </div>
      )}

      {/* Navigation links */}
      <nav className="flex-1 px-2 py-3 space-y-0.5">
        {NAV_ITEMS.map(({ label, to, href, icon: Icon, active }) => {
          const itemClassName = active
            ? 'flex items-center gap-2.5 pl-3 pr-2 py-1.5 active-bg font-medium text-sm rounded-sm'
            : 'flex items-center gap-2.5 pl-3 pr-2 py-1.5 hover-bg text-sm rounded-sm text-muted hover:text-current';

          const content = (
            <>
              <Icon size={15} strokeWidth={2} className="shrink-0" />
              {!collapsed && <span>{label}</span>}
            </>
          );

          if (to) {
            return (
              <Link key={label} to={to} className={itemClassName}>
                {content}
              </Link>
            );
          }

          return (
            <a key={label} href={href ?? '#'} className={itemClassName}>
              {content}
            </a>
          );
        })}
      </nav>

      {/* User Profile at bottom */}
      <SidebarUserFooter user={user} collapsed={collapsed} />
    </aside>
  );
}
