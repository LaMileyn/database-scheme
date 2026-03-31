import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useMenuContext } from './menu-context';
import { useOutsideClick } from '../../hooks/use-outside-click';
import { useKeyboard } from '../../hooks/use-keyboard';
import { menuAnimationVariants } from './menu.animations';

interface MenuContentProps {
    children: ReactNode;
    className?: string;
}

export const MenuContent = ({ children, className }: MenuContentProps) => {
    const { isOpen, setOpen, animation, rootRef } = useMenuContext();
    const [coords, setCoords] = useState<{ top: number; left: number } | null>(null);

    useEffect(() => {
        if (isOpen && rootRef.current) {
            const rect = rootRef.current.getBoundingClientRect();
            setCoords({ top: rect.bottom + 4, left: rect.left });
        }
    }, [isOpen, rootRef]);

    useOutsideClick(rootRef, () => setOpen(false), { enabled: isOpen });
    useKeyboard({ Escape: () => setOpen(false) }, { enabled: isOpen });

    const variants = menuAnimationVariants[animation];

    return createPortal(
        <AnimatePresence>
            {isOpen && coords && (
                <motion.div
                    style={{ top: coords.top, left: coords.left }}
                    className={cn(
                        'fixed z-9999 min-w-40 rounded-md',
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
        </AnimatePresence>,
        document.body,
    );
};
