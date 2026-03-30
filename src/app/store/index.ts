import { configureStore } from '@reduxjs/toolkit';
import { overlaysSlice } from './overlays-slice';
import { canvasSlice } from '../../features/canvas/store/canvas-slice';
import { tablesSlice } from '../../features/entity-table/store/tables-slice';

export const store = configureStore({
    reducer: {
        [overlaysSlice.name]: overlaysSlice.reducer,
        [canvasSlice.name]: canvasSlice.reducer,
        [tablesSlice.name]: tablesSlice.reducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
