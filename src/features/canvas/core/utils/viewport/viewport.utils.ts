import { MIN_SCALE, MAX_SCALE, type TViewport, type TPoint } from '../../model/canvas-models';

export const clampScale = (scale: number, min = MIN_SCALE, max = MAX_SCALE): number =>
  Math.min(Math.max(scale, min), max);

export const applyPan = (viewport: TViewport, dx: number, dy: number): TViewport => ({
  ...viewport,
  translateX: viewport.translateX + dx,
  translateY: viewport.translateY + dy,
});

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

export const screenToCanvas = (screenX: number, screenY: number, viewport: TViewport): TPoint => ({
  x: (screenX - viewport.translateX) / viewport.scale,
  y: (screenY - viewport.translateY) / viewport.scale,
});
