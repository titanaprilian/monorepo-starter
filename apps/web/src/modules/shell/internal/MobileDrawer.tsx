import { Link } from '@tanstack/react-router';
import { X } from 'lucide-react';
import type { User } from '@repo/contracts';
import { NAV_ITEMS } from './navItems';

export interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
}

export function MobileDrawer({ isOpen, onClose, user }: MobileDrawerProps) {
  return (
    <>
      {/* Mobile Slide-over Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          data-testid="mobile-overlay"
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
        />
      )}

      {/* Mobile Slide-over Sidebar */}
      <aside
        data-testid="mobile-sidebar"
        className={`fixed z-40 top-0 left-0 h-full w-64 bg-sidebar border-r border-c transition-transform duration-300 md:hidden flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-14 flex items-center gap-2 px-4 border-b border-c">
          <span className="font-semibold text-sm mono">monoRepo</span>
          <button
            onClick={onClose}
            type="button"
            aria-label="Close menu"
            className="ml-auto text-muted hover:text-current cursor-pointer"
          >
            <X size={16} strokeWidth={2} />
          </button>
        </div>
        <nav className="flex-1 px-2 py-3 space-y-0.5 text-sm">
          {NAV_ITEMS.map(({ label, to, href, active }) => {
            const itemClassName = active
              ? 'block pl-3 pr-2 py-1.5 active-bg font-medium rounded-sm'
              : 'block pl-3 pr-2 py-1.5 hover-bg rounded-sm text-muted hover:text-current';

            if (to) {
              return (
                <Link
                  key={label}
                  to={to}
                  onClick={onClose}
                  className={itemClassName}
                >
                  {label}
                </Link>
              );
            }

            return (
              <a
                key={label}
                href={href ?? '#'}
                onClick={onClose}
                className={itemClassName}
              >
                {label}
              </a>
            );
          })}
        </nav>
        <div className="p-3 border-t border-c">
          <Link
            to="/profile"
            onClick={onClose}
            className="flex items-center gap-3 px-2 py-2 rounded-sm hover-bg transition-colors"
          >
            <img
              src="https://i.pravatar.cc/32?img=12"
              alt="User avatar"
              className="w-8 h-8 rounded-full shrink-0"
            />
            <div className="leading-tight overflow-hidden">
              <div className="text-sm font-medium truncate">
                {user?.name ?? user?.email?.split('@')[0] ?? 'User Name'}
              </div>
              <div className="text-xs text-muted truncate">
                {user?.email ?? 'user@email.com'}
              </div>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}
