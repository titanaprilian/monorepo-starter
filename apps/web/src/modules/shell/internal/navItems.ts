import {
  BarChart2,
  LayoutGrid,
  Settings,
  Tag,
  Users,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  label: string;
  to?: string;
  href?: string;
  icon: LucideIcon;
  active?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/', icon: LayoutGrid, active: true },
  { label: 'Analytics', href: '#', icon: BarChart2 },
  { label: 'Customers', href: '#', icon: Users },
  { label: 'Orders', href: '#', icon: Tag },
  { label: 'Settings', href: '#', icon: Settings },
];
