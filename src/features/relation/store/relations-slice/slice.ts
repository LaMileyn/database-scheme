import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { TRelation } from '../../core/model/relation-models';

interface TRelationsSliceState {
    relations: TRelation[];
}

const initialState: TRelationsSliceState = { relations: [] };

export const relationsSlice = createSlice({
    name: 'relations',
    initialState,
    reducers: {
        setRelations(state, { payload }: PayloadAction<TRelation[]>) {
            state.relations = payload;
        },
        addRelation(state, { payload }: PayloadAction<TRelation>) {
            state.relations.push(payload);
        },
        removeRelation(state, { payload }: PayloadAction<string>) {
            state.relations = state.relations.filter((r) => r.id !== payload);
        },
    },
});
