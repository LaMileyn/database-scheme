import { configureStore } from '@reduxjs/toolkit';
import { overlaysSlice } from './overlays-slice';
import { canvasSlice } from '../../features/canvas/store/canvas-slice';
import { tablesSlice } from '../../features/table/store/tables-slice';
import { relationsSlice } from '../../features/relation/store/relations-slice';
import { draftRelationSlice } from '../../features/relation/store/draft-relation-slice';

export const store = configureStore({
    reducer: {
        [overlaysSlice.name]: overlaysSlice.reducer,
        [canvasSlice.name]: canvasSlice.reducer,
        [tablesSlice.name]: tablesSlice.reducer,
        [relationsSlice.name]: relationsSlice.reducer,
        [draftRelationSlice.name]: draftRelationSlice.reducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
