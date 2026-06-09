import { useCallback, useRef } from 'react';
import { useDraggingNode } from '../../../shared/hooks/use-dragging-node';
import { useViewportSelector } from '../../canvas/store/canvas-slice';
import { useTablesActions } from '../store/tables-slice';
import { useMoveTable } from '../core/use-cases/use-move-table';
import { useBringTableToFront } from '../core/use-cases/use-bring-table-to-front';
import type { TTableNode } from '../core/model/table-models';

export const useTableDrag = (table: TTableNode) => {
    const { scale } = useViewportSelector();
    const { moveTable } = useMoveTable();
    const { bringTableToFront } = useBringTableToFront();
    const { setTableDragOffset, clearTableDragOffset } = useTablesActions();

    const accumRef = useRef({ dx: 0, dy: 0 });

    return useDraggingNode({
        scale,
        onDragStart: useCallback(() => {
            accumRef.current = { dx: 0, dy: 0 };
            bringTableToFront({ id: table.id });
        }, [table.id, bringTableToFront]),
        onDrag: useCallback(({ dx, dy }: { dx: number; dy: number }) => {
            accumRef.current.dx += dx;
            accumRef.current.dy += dy;
            setTableDragOffset({ id: table.id, ...accumRef.current });
        }, [table.id, setTableDragOffset]),
        onDragEnd: useCallback(
            ({ dx, dy }: { dx: number; dy: number }) => {
                clearTableDragOffset(table.id);
                moveTable({
                    id: table.id,
                    x: table.position.x + dx,
                    y: table.position.y + dy,
                });
            },
            [table.id, table.position.x, table.position.y, moveTable, clearTableDragOffset],
        ),
    });
};
