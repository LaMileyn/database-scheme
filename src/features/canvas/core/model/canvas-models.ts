export type TViewport = {
    scale: number;
    translateX: number;
    translateY: number;
};

export type TPoint = {
    x: number;
    y: number;
};

export const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5] as const;
export const MIN_SCALE = ZOOM_STEPS[0];
export const MAX_SCALE = ZOOM_STEPS[ZOOM_STEPS.length - 1];
export const DEFAULT_VIEWPORT: TViewport = { scale: 1, translateX: 0, translateY: 0 };
