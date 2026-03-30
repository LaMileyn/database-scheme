import { MIN_SCALE, MAX_SCALE } from '../../model/canvas-models';

export const clampScale = (scale: number, min = MIN_SCALE, max = MAX_SCALE): number =>
    Math.min(Math.max(scale, min), max);
