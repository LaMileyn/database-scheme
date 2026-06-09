import type { TTableNode } from '../../core/model/table-models';

export type TTablesLoadingStatus = 'idle' | 'loading' | 'loaded' | 'error';

export type TDragOffset = { dx: number; dy: number };

export interface TTablesSliceState {
    tables: TTableNode[];
    status: TTablesLoadingStatus;
    diagramId: string | null;
    dragOffsetByTableId: Record<string, TDragOffset>;
}
