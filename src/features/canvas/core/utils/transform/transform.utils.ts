import type { TViewport } from '../../model/canvas-models';

export const getCSSTransform = (viewport: TViewport): string =>
    `translate(${viewport.translateX}px, ${viewport.translateY}px) scale(${viewport.scale})`;
