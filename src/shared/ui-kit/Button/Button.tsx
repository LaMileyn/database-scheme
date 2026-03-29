import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { buttonVariants, type ButtonVariantProps } from './button.variants';
import { Spinner } from '../Spinner/Spinner';

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>, ButtonVariantProps {
  text: string;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  loading?: boolean;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ text, leftSlot, rightSlot, loading, variant, size, fullWidth, className, disabled, ...props }, ref) => (
    <button
      ref={ref}
      disabled={disabled ?? loading}
      className={cn(buttonVariants({ variant, size }), fullWidth && 'w-full', className)}
      {...props}
    >
      {loading ? <Spinner /> : leftSlot}
      {text}
      {!loading && rightSlot}
    </button>
  ),
);

Button.displayName = 'Button';
