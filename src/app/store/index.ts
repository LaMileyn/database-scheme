import { configureStore } from '@reduxjs/toolkit';
import { overlaysSlice } from './overlays-slice';

export const store = configureStore({
    reducer: {
        [overlaysSlice.name]: overlaysSlice.reducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
