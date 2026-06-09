import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface TDraftRelationActive {
    sourceTableId: string;
    sourceColumnId: string;
    sourceSide: 'left' | 'right';
    currentX: number;
    currentY: number;
    hoveredTargetTableId: string | null;
}

interface TDraftRelationState {
    active: TDraftRelationActive | null;
}

const initialState: TDraftRelationState = { active: null };

export const draftRelationSlice = createSlice({
    name: 'draftRelation',
    initialState,
    reducers: {
        startDraft(state, { payload }: PayloadAction<Omit<TDraftRelationActive, 'hoveredTargetTableId'>>) {
            state.active = { ...payload, hoveredTargetTableId: null };
        },
        updateDraft(state, { payload }: PayloadAction<{ currentX: number; currentY: number }>) {
            if (!state.active) return;
            state.active.currentX = payload.currentX;
            state.active.currentY = payload.currentY;
        },
        setHoveredTarget(state, { payload }: PayloadAction<string | null>) {
            if (!state.active) return;
            state.active.hoveredTargetTableId = payload;
        },
        clearDraft(state) {
            state.active = null;
        },
    },
});
