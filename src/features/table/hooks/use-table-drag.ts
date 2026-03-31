import { useCallback } from 'react';
import { useDraggingNode } from '../../../shared/hooks/use-dragging-node';
import { useViewportSelector } from '../../canvas/store/canvas-slice';
import { useMoveTable } from '../core/use-cases/use-move-table';
import { useBringTableToFront } from '../core/use-cases/use-bring-table-to-front';
import type { TTableNode } from '../core/model/table-models';

export const useTableDrag = (table: TTableNode) => {
    const { scale } = useViewportSelector();
    const { moveTable } = useMoveTable();
    const { bringTableToFront } = useBringTableToFront();

    return useDraggingNode({
        scale,
        onDragStart: useCallback(
            () => bringTableToFront({ id: table.id }),
            [table.id, bringTableToFront],
        ),
        onDragEnd: useCallback(
            ({ dx, dy }: { dx: number; dy: number }) =>
                moveTable({
                    id: table.id,
                    x: table.position.x + dx,
                    y: table.position.y + dy,
                }),
            [table.id, table.position.x, table.position.y, moveTable],
        ),
    });
};
