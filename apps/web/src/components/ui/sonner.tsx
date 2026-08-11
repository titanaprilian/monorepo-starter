import { Toaster as Sonner } from 'sonner';
import { useThemeStore } from '@/store/themeStore';

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const theme = useThemeStore((state) => state.theme);

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            'group toast group-[.toaster]:bg-[var(--card)] group-[.toaster]:text-[var(--fg)] group-[.toaster]:border-[var(--border)] group-[.toaster]:shadow-lg',
          description: 'group-[.toast]:text-[var(--muted)]',
          actionButton:
            'group-[.toast]:bg-[var(--primary)] group-[.toast]:text-[var(--primary-fg)]',
          cancelButton:
            'group-[.toast]:bg-[var(--hover)] group-[.toast]:text-[var(--muted)]',
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
export default Toaster;
