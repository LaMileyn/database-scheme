import type { TTableNode } from '../model/table-models';
import type { TDragOffset } from '../../store/tables-slice';
import type { TPoint } from '../../../canvas/core/model/canvas-models';

export const getTableDisplayPosition = (
    table: TTableNode,
    dragOffsets: Record<string, TDragOffset>,
): TPoint => {
    const offset = dragOffsets[table.id];
    return {
        x: table.position.x + (offset?.dx ?? 0),
        y: table.position.y + (offset?.dy ?? 0),
    };
};
