import { type Variants } from 'framer-motion';
import { type TMenuAnimation } from './menu-context';

export const menuAnimationVariants: Record<TMenuAnimation, Variants> = {
    fade: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.15 } },
        exit: { opacity: 0, transition: { duration: 0.1 } },
    },
    'slide-down': {
        hidden: { opacity: 0, y: -8 },
        visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 400, damping: 30 } },
        exit: { opacity: 0, y: -8, transition: { duration: 0.1 } },
    },
    'slide-up': {
        hidden: { opacity: 0, y: 8 },
        visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 400, damping: 30 } },
        exit: { opacity: 0, y: 8, transition: { duration: 0.1 } },
    },
    scale: {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 400, damping: 30 } },
        exit: { opacity: 0, scale: 0.95, transition: { duration: 0.1 } },
    },
    none: {
        hidden: {},
        visible: {},
        exit: {},
    },
};
