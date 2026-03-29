import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { EOverlayStrategy, OVERLAYS_SLICE_NAME } from './constants';
import { type TOverlaysSliceState, type TSetOverlayDataPayload } from './types';

const initialState: TOverlaysSliceState = {
    stack: [],
    data: {},
};

export const overlaysSlice = createSlice({
    name: OVERLAYS_SLICE_NAME,
    initialState,
    reducers: {
        openOverlay(
            state,
            action: PayloadAction<{
                overlayName: string;
                strategy?: EOverlayStrategy;
            }>,
        ) {
            const { overlayName, strategy = EOverlayStrategy.Replace } =
                action.payload;

            const newItem = { name: overlayName, isVisible: true };

            switch (strategy) {
                case EOverlayStrategy.Stack:
                    state.stack.push(newItem);
                    break;
                case EOverlayStrategy.Replace:
                    if (state.stack.length > 0) {
                        const last = state.stack[state.stack.length - 1];
                        if (last) last.isVisible = false;
                    }
                    state.stack.push(newItem);
                    break;
                case EOverlayStrategy.Reset:
                default:
                    state.stack = [newItem];
            }
        },
        closeOverlay(state) {
            state.stack.pop();
            if (state.stack.length > 0) {
                const last = state.stack[state.stack.length - 1];
                if (last) last.isVisible = true;
            }
        },
        closeAllOverlays(state) {
            state.stack = [];
        },
        setOverlayData(
            state,
            action: PayloadAction<TSetOverlayDataPayload>,
        ) {
            Object.assign(state.data, {
                [action.payload.name]: action.payload.data,
            });
        },
    },
});
