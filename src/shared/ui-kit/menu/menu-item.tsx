import { type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { useMenuContext } from './menu-context';

export interface MenuItemProps {
  children: ReactNode;
  rightSlot?: ReactNode;
  onClick?: () => void;
  variant?: 'default' | 'destructive';
  disabled?: boolean;
}

export const MenuItem = ({
  children,
  rightSlot,
  onClick,
  variant = 'default',
  disabled,
}: MenuItemProps) => {
  const { setOpen } = useMenuContext();

  const handleClick = () => {
    onClick?.();
    setOpen(false);
  };

  return (
    <button
      className={cn(
        'flex w-full items-center justify-between gap-2 px-3 py-1.5 text-sm transition-colors',
        'hover:bg-accent hover:text-accent-foreground',
        'disabled:pointer-events-none disabled:opacity-50',
        variant === 'destructive' && 'text-destructive hover:text-destructive',
      )}
      onClick={handleClick}
      disabled={disabled}
    >
      <span>{children}</span>
      {rightSlot && <span className="ml-auto text-muted-foreground">{rightSlot}</span>}
    </button>
  );
};
