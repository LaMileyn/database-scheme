import type { TViewport, TPoint } from '../../model/canvas-models';

export const screenToCanvas = (screenX: number, screenY: number, viewport: TViewport): TPoint => ({
    x: (screenX - viewport.translateX) / viewport.scale,
    y: (screenY - viewport.translateY) / viewport.scale,
});
