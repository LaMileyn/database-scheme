import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { CANVAS_SLICE_NAME } from './constants';
import type { TCanvasSliceState } from './types';
import { DEFAULT_VIEWPORT } from '../../core/model/canvas-models';
import { applyPan } from '../../core/utils/viewport/apply-pan';
import { applyZoom } from '../../core/utils/viewport/apply-zoom';

const initialState: TCanvasSliceState = {
    scale: DEFAULT_VIEWPORT.scale,
    translateX: DEFAULT_VIEWPORT.translateX,
    translateY: DEFAULT_VIEWPORT.translateY,
};

export const canvasSlice = createSlice({
    name: CANVAS_SLICE_NAME,
    initialState,
    reducers: {
        pan(state, { payload }: PayloadAction<{ dx: number; dy: number }>) {
            const next = applyPan(state, payload.dx, payload.dy);
            state.translateX = next.translateX;
            state.translateY = next.translateY;
        },
        zoom(
            state,
            { payload }: PayloadAction<{ delta: number; originX: number; originY: number }>,
        ) {
            const next = applyZoom(state, payload.delta, payload.originX, payload.originY);
            state.scale = next.scale;
            state.translateX = next.translateX;
            state.translateY = next.translateY;
        },
        resetViewport(state) {
            state.scale = DEFAULT_VIEWPORT.scale;
            state.translateX = DEFAULT_VIEWPORT.translateX;
            state.translateY = DEFAULT_VIEWPORT.translateY;
        },
    },
});
