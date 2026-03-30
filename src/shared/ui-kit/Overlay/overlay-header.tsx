import { type ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface OverlayHeaderProps {
    children: ReactNode;
    className?: string;
}

export const OverlayHeader = ({ children, className }: OverlayHeaderProps) => (
    <div className={cn('flex flex-col gap-1 px-6 pt-6 pb-4 shrink-0', className)}>
        {children}
    </div>
);
