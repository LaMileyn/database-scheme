import { configureStore } from '@reduxjs/toolkit';
import { overlaysSlice } from './overlays-slice';
import { canvasSlice } from './canvas-slice';

export const store = configureStore({
    reducer: {
        [overlaysSlice.name]: overlaysSlice.reducer,
        [canvasSlice.name]: canvasSlice.reducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
