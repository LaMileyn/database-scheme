import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { Spinner } from '../spinner/spinner';

const iconButtonVariants = cva(
    'inline-flex items-center justify-center transition-colors cursor-pointer ' +
        'disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed ' +
        'focus-visible:outline-none focus-visible:ring-2 ' +
        'hover:bg-accent hover:text-accent-foreground',
    {
        variants: {
            variant: {
                rounded: 'rounded-full',
                square: 'rounded-md',
            },
            size: {
                sm: 'h-7 w-7',
                md: 'h-9 w-9',
                lg: 'h-10 w-10',
            },
        },
        defaultVariants: {
            variant: 'square',
            size: 'md',
        },
    },
);

export interface IconButtonProps
    extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
        VariantProps<typeof iconButtonVariants> {
    icon: ReactNode;
    'aria-label': string;
    loading?: boolean;
    hint?: string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
    ({ icon, loading, variant, size, className, disabled, hint, ...props }, ref) => (
        <button
            ref={ref}
            disabled={disabled ?? loading}
            title={hint}
            className={cn(iconButtonVariants({ variant, size }), className)}
            {...props}
        >
            {loading ? <Spinner /> : icon}
        </button>
    ),
);

IconButton.displayName = 'IconButton';
