import type { TViewport } from '../../model/canvas-models';

export const applyPan = (viewport: TViewport, dx: number, dy: number): TViewport => ({
    ...viewport,
    translateX: viewport.translateX + dx,
    translateY: viewport.translateY + dy,
});
