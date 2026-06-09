import type { TTableNode } from '../../../table/core/model/table-models';
import type { TDragOffset } from '../../../table/store/tables-slice';
import type { TPoint } from '../../../canvas/core/model/canvas-models';
import {
    TABLE_WIDTH,
    TABLE_HEADER_HEIGHT,
    TABLE_ROW_HEIGHT,
} from '../../../table/core/model/table-layout';

export const getAnchorPoint = (
    table: TTableNode,
    columnId: string,
    side: 'left' | 'right',
    dragOffsets: Record<string, TDragOffset>,
): TPoint => {
    const offset = dragOffsets[table.id];
    const x = table.position.x + (offset?.dx ?? 0);
    const y = table.position.y + (offset?.dy ?? 0);

    const colIndex = table.columns.findIndex((c) => c.id === columnId);
    const rowIndex = colIndex === -1 ? 0 : colIndex;

    return {
        x: x + (side === 'right' ? TABLE_WIDTH : 0),
        y: y + TABLE_HEADER_HEIGHT + rowIndex * TABLE_ROW_HEIGHT + TABLE_ROW_HEIGHT / 2,
    };
};
