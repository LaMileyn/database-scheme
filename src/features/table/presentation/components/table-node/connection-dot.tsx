import type React from 'react';
import { cn } from '@/shared/utils/cn';
import { useViewportSelector } from '../../../../canvas/store/canvas-slice';
import { useTablesSelector, useDragOffsetsSelector } from '../../../store/tables-slice';
import { useDraftRelationActions } from '../../../../relation/store/draft-relation-slice';
import { useRelationsActions } from '../../../../relation/store/relations-slice';
import { hitTestColumn } from '../../../../relation/core/utils/hit-test-column';
import { hitTestTable } from '../../../../relation/core/utils/hit-test-table';
import { getAnchorPoint } from '../../../../relation/core/utils/get-anchor-point';
import { createBaseRelation } from '../../../../relation/core/utils/create-base-relation';
import { TABLE_WIDTH } from '../../../core/model/table-layout';



interface ConnectionDotProps {
    tableId: string;
    columnId: string;
    side: 'left' | 'right';
    top: number;
    forceVisible?: boolean;
}

export const ConnectionDot = ({ tableId, columnId, side, top, forceVisible }: ConnectionDotProps) => {
    const viewport = useViewportSelector();
    const tables = useTablesSelector();
    const dragOffsets = useDragOffsetsSelector();
    const { startDraft, updateDraft, setHoveredTarget, clearDraft } = useDraftRelationActions();
    const { addRelation } = useRelationsActions();

    const toCanvas = (clientX: number, clientY: number) => ({
        x: (clientX - viewport.translateX) / viewport.scale,
        y: (clientY - viewport.translateY) / viewport.scale,
    });

    const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        const pos = toCanvas(e.clientX, e.clientY);
        startDraft({ sourceTableId: tableId, sourceColumnId: columnId, sourceSide: side, currentX: pos.x, currentY: pos.y });
    };

    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const pos = toCanvas(e.clientX, e.clientY);

        const targetTableId = hitTestTable(tables, dragOffsets, pos.x, pos.y, tableId);
        setHoveredTarget(targetTableId);

        let currentX = pos.x;
        let currentY = pos.y;

        if (targetTableId) {
            const targetTable = tables.find((t) => t.id === targetTableId);
            const targetCol = hitTestColumn(tables, dragOffsets, pos.x, pos.y, tableId);
            if (targetTable && targetCol) {
                const offset = dragOffsets[targetTableId];
                const targetCenterX = targetTable.position.x + (offset?.dx ?? 0) + TABLE_WIDTH / 2;
                const targetSide: 'left' | 'right' = pos.x < targetCenterX ? 'left' : 'right';
                const anchor = getAnchorPoint(targetTable, targetCol.columnId, targetSide, dragOffsets);
                currentX = anchor.x;
                currentY = anchor.y;
            }
        }

        updateDraft({ currentX, currentY });
    };

    const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const pos = toCanvas(e.clientX, e.clientY);
        const target = hitTestColumn(tables, dragOffsets, pos.x, pos.y, tableId);
        if (target) {
            addRelation(createBaseRelation(tableId, columnId, target.tableId, target.columnId));
        }
        clearDraft();
    };

    return (
        <div
            className={cn(
                'absolute w-3 h-3 rounded-full bg-brand border-2 border-background',
                'transition-[opacity,transform] cursor-crosshair z-10',
                'opacity-0 group-hover:opacity-100 hover:scale-125',
                forceVisible && 'opacity-100',
                side === 'left' ? '-left-1.5' : '-right-1.5',
            )}
            style={{ top }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
        />
    );
};
