import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { TTableNode } from '../../core/model/table-models';
import type { TTablesSliceState } from './types';
import { TABLES_SLICE_NAME } from './constants';
import { moveElement } from '../../../../shared/utils/canvas-element/move-element';
import { bringToFront } from '../../../../shared/utils/canvas-element/bring-to-front';

const initialState: TTablesSliceState = { tables: [], status: 'idle', diagramId: null };

export const tablesSlice = createSlice({
    name: TABLES_SLICE_NAME,
    initialState,
    reducers: {
        setTables(
            state,
            { payload }: PayloadAction<{ tables: TTableNode[]; diagramId: string }>,
        ) {
            state.tables = payload.tables;
            state.status = 'loaded';
            state.diagramId = payload.diagramId;
        },
        setTablesStatus(
            state,
            { payload }: PayloadAction<{ status: TTablesSliceState['status']; diagramId: string }>,
        ) {
            state.status = payload.status;
            state.diagramId = payload.diagramId;
        },
        addTableNode(state, { payload }: PayloadAction<TTableNode>) {
            state.tables.push(payload);
        },
        removeTableNode(state, { payload }: PayloadAction<string>) {
            state.tables = state.tables.filter((t) => t.id !== payload);
        },
        moveTableNode(
            state,
            { payload }: PayloadAction<{ id: string; x: number; y: number }>,
        ) {
            state.tables = moveElement(
                state.tables as TTableNode[],
                payload,
            ) as typeof state.tables;
        },
        bringTableNodeToFront(
            state,
            { payload }: PayloadAction<{ id: string }>,
        ) {
            const maxZIndex = Math.max(...state.tables.map((t) => t.zIndex), 0);
            const { items } = bringToFront(state.tables as TTableNode[], {
                id: payload.id,
                maxZIndex,
            });
            state.tables = items as typeof state.tables;
        },
    },
});
