import { type ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface OverlayDescriptionProps {
    children: ReactNode;
    className?: string;
}

export const OverlayDescription = ({
    children,
    className,
}: OverlayDescriptionProps) => (
    <p className={cn('text-sm text-muted-foreground', className)}>{children}</p>
);
