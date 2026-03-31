type Viewport = { scale: number; translateX: number; translateY: number };

export const screenToCanvas = (
    screenX: number,
    screenY: number,
    viewport: Viewport,
): { x: number; y: number } => ({
    x: (screenX - viewport.translateX) / viewport.scale,
    y: (screenY - viewport.translateY) / viewport.scale,
});
