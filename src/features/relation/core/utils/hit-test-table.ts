import type { TTableNode } from '../../../table/core/model/table-models';
import type { TDragOffset } from '../../../table/store/tables-slice';
import { TABLE_WIDTH, TABLE_HEADER_HEIGHT, TABLE_ROW_HEIGHT } from '../../../table/core/model/table-layout';

export const hitTestTable = (
    tables: TTableNode[],
    dragOffsets: Record<string, TDragOffset>,
    x: number,
    y: number,
    excludeTableId?: string,
): string | null => {
    for (const table of tables) {
        if (table.id === excludeTableId) continue;
        const offset = dragOffsets[table.id];
        const tx = table.position.x + (offset?.dx ?? 0);
        const ty = table.position.y + (offset?.dy ?? 0);
        const height = TABLE_HEADER_HEIGHT + table.columns.length * TABLE_ROW_HEIGHT;
        if (x >= tx && x <= tx + TABLE_WIDTH && y >= ty && y <= ty + height) {
            return table.id;
        }
    }
    return null;
};
