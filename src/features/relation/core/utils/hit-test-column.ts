import type { TTableNode } from '../../../table/core/model/table-models';
import type { TDragOffset } from '../../../table/store/tables-slice';
import { TABLE_WIDTH, TABLE_HEADER_HEIGHT, TABLE_ROW_HEIGHT } from '../../../table/core/model/table-layout';

export const hitTestColumn = (
    tables: TTableNode[],
    dragOffsets: Record<string, TDragOffset>,
    x: number,
    y: number,
    excludeTableId?: string,
): { tableId: string; columnId: string } | null => {
    for (const table of tables) {
        if (table.id === excludeTableId) continue;
        const offset = dragOffsets[table.id];
        const tx = table.position.x + (offset?.dx ?? 0);
        const ty = table.position.y + (offset?.dy ?? 0);
        if (x < tx || x > tx + TABLE_WIDTH) continue;
        for (let i = 0; i < table.columns.length; i++) {
            const rowY = ty + TABLE_HEADER_HEIGHT + i * TABLE_ROW_HEIGHT;
            if (y >= rowY && y <= rowY + TABLE_ROW_HEIGHT) {
                return { tableId: table.id, columnId: table.columns[i].id };
            }
        }
    }
    return null;
};
