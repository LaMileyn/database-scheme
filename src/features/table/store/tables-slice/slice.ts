import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { TTableNode } from '../../core/model/table-models';
import type { TColumn } from '../../core/model/column-models';
import type { TTablesSliceState, TDragOffset } from './types';
import { TABLES_SLICE_NAME } from './constants';
import { moveElement } from '../../../../shared/utils/canvas-element/move-element';
import { bringToFront } from '../../../../shared/utils/canvas-element/bring-to-front';
import { addColumn } from '../../core/utils/column/add-column';
import { updateColumn } from '../../core/utils/column/update-column';
import { removeColumn } from '../../core/utils/column/remove-column';
import { reorderColumns } from '../../core/utils/column/reorder-columns';

const initialState: TTablesSliceState = { tables: [], status: 'idle', diagramId: null, dragOffsetByTableId: {} };

export const tablesSlice = createSlice({
  name: TABLES_SLICE_NAME,
  initialState,
  reducers: {
    setTables(state, { payload }: PayloadAction<{ tables: TTableNode[]; diagramId: string }>) {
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
    moveTableNode(state, { payload }: PayloadAction<{ id: string; x: number; y: number }>) {
      state.tables = moveElement(state.tables, payload);
    },
    bringTableNodeToFront(state, { payload }: PayloadAction<{ id: string }>) {
      const maxZIndex = Math.max(...state.tables.map((t) => t.zIndex), 0);
      const { items } = bringToFront(state.tables, {
        id: payload.id,
        maxZIndex,
      });
      state.tables = items;
    },
    addColumn(state, { payload }: PayloadAction<{ tableId: string; column: TColumn }>) {
      const table = state.tables.find((t) => t.id === payload.tableId);
      if (!table) return;
      table.columns = addColumn(table.columns, payload.column);
    },
    updateColumn(state, { payload }: PayloadAction<{ tableId: string; column: TColumn }>) {
      const table = state.tables.find((t) => t.id === payload.tableId);
      if (!table) return;
      table.columns = updateColumn(table.columns, payload.column);
    },
    removeColumn(state, { payload }: PayloadAction<{ tableId: string; columnId: string }>) {
      const table = state.tables.find((t) => t.id === payload.tableId);
      if (!table) return;
      table.columns = removeColumn(table.columns, payload.columnId);
    },
    reorderColumns(
      state,
      { payload }: PayloadAction<{ tableId: string; fromIndex: number; toIndex: number }>,
    ) {
      const table = state.tables.find((t) => t.id === payload.tableId);
      if (!table) return;
      table.columns = reorderColumns(table.columns, payload.fromIndex, payload.toIndex);
    },
    setTableDragOffset(state, { payload }: PayloadAction<{ id: string } & TDragOffset>) {
      state.dragOffsetByTableId[payload.id] = { dx: payload.dx, dy: payload.dy };
    },
    clearTableDragOffset(state, { payload }: PayloadAction<string>) {
      delete state.dragOffsetByTableId[payload];
    },
  },
});
