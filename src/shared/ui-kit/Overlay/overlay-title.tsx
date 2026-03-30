import { cn } from '../../utils/cn';

interface OverlayTitleProps {
    text: string;
    className?: string;
}

export const OverlayTitle = ({ text, className }: OverlayTitleProps) => (
    <h2 className={cn('text-lg font-semibold leading-none', className)}>
        {text}
    </h2>
);
