import { cva, type VariantProps } from 'class-variance-authority';

export const buttonVariants = cva(
    'inline-flex items-center justify-center gap-2 font-medium transition-colors cursor-pointer ' +
        'disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed ' +
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    {
        variants: {
            variant: {
                primary:
                    'bg-primary text-primary-foreground hover:bg-primary/90 rounded-md',
                secondary:
                    'border border-input bg-transparent hover:bg-accent hover:text-accent-foreground rounded-md',
                ghost: 'hover:bg-accent hover:text-accent-foreground rounded-md',
                link: 'text-primary underline-offset-4 hover:underline p-0 h-auto',
            },
            size: {
                sm: 'h-8 px-3 text-xs',
                md: 'h-9 px-4 text-sm',
                lg: 'h-10 px-6 text-sm',
            },
        },
        defaultVariants: {
            variant: 'primary',
            size: 'md',
        },
    },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
