import { type ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface OverlayActionsProps {
    children: ReactNode;
    className?: string;
}

export const OverlayActions = ({ children, className }: OverlayActionsProps) => (
    <div
        className={cn(
            'flex items-center gap-3 px-6 py-4 shrink-0',
            'border-t border-border bg-background',
            className,
        )}
    >
        {children}
    </div>
);
