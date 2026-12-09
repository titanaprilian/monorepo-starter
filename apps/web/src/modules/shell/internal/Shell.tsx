import { useState, type ReactNode } from 'react';
import { useUIStore } from '@/store/uiStore';
import { useAuth } from '@/modules/auth';
import { SidebarNav } from './SidebarNav';
import { MobileDrawer } from './MobileDrawer';
import { TopBar } from './TopBar';

export interface ShellProps {
  children: ReactNode;
}

export function Shell({ children }: ShellProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { sidebarCollapsed, toggleSidebar, toggleTheme } = useUIStore();
  const { user } = useAuth();

  return (
    <div className="flex h-screen overflow-hidden">
      <SidebarNav
        collapsed={sidebarCollapsed}
        onToggleCollapse={toggleSidebar}
        user={user}
      />

      <MobileDrawer
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        user={user}
      />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          onOpenMobile={() => setIsMobileOpen(true)}
          onToggleTheme={toggleTheme}
          userEmail={user?.email}
        />

        {/* Content area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-5">{children}</main>
      </div>
    </div>
  );
}
