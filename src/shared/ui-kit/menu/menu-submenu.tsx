import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useMenuContext, SubMenuContext, useSubMenuContext } from './menu-context';
import { menuAnimationVariants } from './menu.animations';

interface SubMenuProps {
    children: ReactNode;
}

export const SubMenu = ({ children }: SubMenuProps) => {
    const [isOpen, setOpen] = useState(false);
    const { animation } = useMenuContext();

    return (
        <SubMenuContext.Provider value={{ isOpen, setOpen, animation }}>
            <div
                className="relative"
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
            >
                {children}
            </div>
        </SubMenuContext.Provider>
    );
};

interface SubMenuTriggerProps {
    children: ReactNode;
    rightSlot?: ReactNode;
    disabled?: boolean;
}

export const SubMenuTrigger = ({ children, rightSlot, disabled }: SubMenuTriggerProps) => (
    <button
        className={cn(
            'flex w-full items-center justify-between gap-2 px-3 py-1.5 text-sm transition-colors',
            'hover:bg-accent hover:text-accent-foreground',
            'disabled:pointer-events-none disabled:opacity-50',
        )}
        disabled={disabled}
    >
        <span>{children}</span>
        {rightSlot && (
            <span className="ml-auto text-muted-foreground">{rightSlot}</span>
        )}
    </button>
);

interface SubMenuContentProps {
    children: ReactNode;
    className?: string;
}

export const SubMenuContent = ({ children, className }: SubMenuContentProps) => {
    const { isOpen, animation } = useSubMenuContext();
    const variants = menuAnimationVariants[animation];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className={cn(
                        'absolute left-full top-0 z-50 min-w-40 rounded-md',
                        'border border-border bg-background py-1 shadow-md',
                        className,
                    )}
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                >
                    {children}
                </motion.div>
            )}
        </AnimatePresence>
    );
};
