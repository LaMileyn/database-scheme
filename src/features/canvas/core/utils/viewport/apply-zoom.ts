import type { TViewport } from '../../model/canvas-models';
import { clampScale } from './clamp-scale';

/**
 * Zoom toward a focal point (originX, originY) in screen coordinates.
 * delta > 0 = zoom in, delta < 0 = zoom out.
 */
export const applyZoom = (
    viewport: TViewport,
    delta: number,
    originX: number,
    originY: number,
): TViewport => {
    const newScale = clampScale(viewport.scale * (1 + delta));
    const scaleRatio = newScale / viewport.scale;

    return {
        scale: newScale,
        translateX: originX - scaleRatio * (originX - viewport.translateX),
        translateY: originY - scaleRatio * (originY - viewport.translateY),
    };
};
