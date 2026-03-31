import { forwardRef, type ReactNode, type SelectHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const selectVariants = cva('flex items-center gap-1 transition-colors', {
    variants: {
        variant: {
            outline: 'border border-input bg-background focus-within:border-ring',
            filled: 'bg-accent border border-transparent focus-within:border-ring',
            ghost: 'border border-transparent bg-transparent focus-within:bg-accent/50',
        },
        size: {
            sm: 'h-7 px-2 text-sm',
            md: 'h-9 px-3 text-sm',
            lg: 'h-11 px-4 text-base',
        },
        radius: {
            sm: 'rounded',
            md: 'rounded-md',
            lg: 'rounded-lg',
        },
    },
    defaultVariants: {
        variant: 'outline',
        size: 'md',
        radius: 'md',
    },
});

export interface SelectProps
    extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'>,
        VariantProps<typeof selectVariants> {
    options: { value: string; label: string }[];
    leftSlot?: ReactNode;
    rightSlot?: ReactNode;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
    ({ options, leftSlot, rightSlot, variant, size, radius, className, ...props }, ref) => (
        <div className={cn(selectVariants({ variant, size, radius }), className)}>
            {leftSlot && <span className="shrink-0 text-muted-foreground">{leftSlot}</span>}
            <select
                ref={ref}
                className="min-w-0 flex-1 bg-transparent outline-none cursor-pointer"
                {...props}
            >
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {rightSlot && <span className="shrink-0 text-muted-foreground">{rightSlot}</span>}
        </div>
    ),
);

Select.displayName = 'Select';
