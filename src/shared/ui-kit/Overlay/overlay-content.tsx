import { type ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface OverlayContentProps {
    children: ReactNode;
    className?: string;
}

export const OverlayContent = ({ children, className }: OverlayContentProps) => (
    <div className={cn('flex-1 overflow-y-auto px-6 py-2', className)}>
        {children}
    </div>
);
