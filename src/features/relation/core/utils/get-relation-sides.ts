import type { TTableNode } from '../../../table/core/model/table-models';
import type { TDragOffset } from '../../../table/store/tables-slice';
import { TABLE_WIDTH } from '../../../table/core/model/table-layout';

export const getRelationSides = (
    sourceTable: TTableNode,
    targetTable: TTableNode,
    dragOffsets: Record<string, TDragOffset>,
): { sourceSide: 'left' | 'right'; targetSide: 'left' | 'right' } => {
    const srcOffset = dragOffsets[sourceTable.id];
    const tgtOffset = dragOffsets[targetTable.id];

    const srcCenterX =
        sourceTable.position.x + (srcOffset?.dx ?? 0) + TABLE_WIDTH / 2;
    const tgtCenterX =
        targetTable.position.x + (tgtOffset?.dx ?? 0) + TABLE_WIDTH / 2;

    const sourceSide: 'left' | 'right' = tgtCenterX >= srcCenterX ? 'right' : 'left';
    const targetSide: 'left' | 'right' = sourceSide === 'right' ? 'left' : 'right';

    return { sourceSide, targetSide };
};
