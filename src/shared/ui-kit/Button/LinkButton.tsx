import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { buttonVariants, type ButtonVariantProps } from './button.variants';

type InternalLink = { to: string; externalLink?: never };
type ExternalLink = { externalLink: string; to?: never };

export interface LinkButtonBaseProps extends ButtonVariantProps {
    text: string;
    disabled?: boolean;
    fullWidth?: boolean;
    className?: string;
}

export type LinkButtonProps = LinkButtonBaseProps & (InternalLink | ExternalLink);

export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(
    ({ text, to, externalLink, disabled, fullWidth, variant, size, className }, ref) => {
        const classes = cn(
            buttonVariants({ variant, size }),
            fullWidth && 'w-full',
            disabled && 'pointer-events-none opacity-50',
            className,
        );

        if (externalLink) {
            return (
                <a
                    ref={ref}
                    href={externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classes}
                >
                    {text}
                </a>
            );
        }

        return (
            <Link ref={ref} to={to!} className={classes}>
                {text}
            </Link>
        );
    },
);

LinkButton.displayName = 'LinkButton';
