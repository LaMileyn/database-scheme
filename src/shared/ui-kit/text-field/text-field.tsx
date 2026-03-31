import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const textFieldVariants = cva('flex items-center gap-1 transition-colors', {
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

export interface TextFieldProps
  extends
    Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof textFieldVariants> {
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  fullWidth?: boolean;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ leftSlot, rightSlot, variant, size, radius, className, fullWidth, ...props }, ref) => (
    <div
      className={cn(textFieldVariants({ variant, size, radius }), fullWidth && 'w-full', className)}
    >
      {leftSlot && <span className="shrink-0 text-muted-foreground">{leftSlot}</span>}
      <input
        ref={ref}
        className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
        {...props}
      />
      {rightSlot && <span className="shrink-0 text-muted-foreground">{rightSlot}</span>}
    </div>
  ),
);

TextField.displayName = 'TextField';
