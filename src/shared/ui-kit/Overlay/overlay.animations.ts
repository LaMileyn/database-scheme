import { type Variants, type TargetAndTransition } from 'framer-motion';
import { type OverlayPosition, type OverlayAnimation } from './Overlay';

const slideMap: Record<OverlayPosition, TargetAndTransition> = {
    right: { x: '100%' },
    left: { x: '-100%' },
    bottom: { y: '100%' },
    center: { scale: 0.95, opacity: 0 },
};

const animationMap: Record<OverlayAnimation, (position: OverlayPosition) => TargetAndTransition> = {
    fade: () => ({ opacity: 0 }),
    slide: (position) => slideMap[position],
    scale: () => ({ scale: 0.95, opacity: 0 }),
};

export const getPanelVariants = (
    position: OverlayPosition,
    enterAnimation: OverlayAnimation,
    exitAnimation: OverlayAnimation,
): Variants => ({
    hidden: animationMap[enterAnimation](position),
    visible: {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        transition: { type: 'spring', damping: 30, stiffness: 300 },
    },
    exit: {
        ...animationMap[exitAnimation](position),
        transition: { duration: 0.2, ease: 'easeIn' },
    },
});

export const backdropVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.2 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
};
