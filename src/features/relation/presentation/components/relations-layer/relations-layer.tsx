import { useEffect, useRef } from 'react';
import { useTablesSelector, useDragOffsetsSelector } from '../../../../table/store/tables-slice';
import { useRelationsSelector } from '../../../store/relations-slice';
import { useViewportSelector } from '../../../../canvas/store/canvas-slice';
import { getRelationSides } from '../../../core/utils/get-relation-sides';
import { getAnchorPoint } from '../../../core/utils/get-anchor-point';
import { drawRelationPath } from '../../../core/utils/draw-relation-path';

export const RelationsLayer = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const tables = useTablesSelector();
    const relations = useRelationsSelector();
    const viewport = useViewportSelector();
    const dragOffsets = useDragOffsetsSelector();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform(
            viewport.scale,
            0,
            0,
            viewport.scale,
            viewport.translateX,
            viewport.translateY,
        );

        for (const relation of relations) {
            const sourceTable = tables.find((t) => t.id === relation.sourceTableId);
            const targetTable = tables.find((t) => t.id === relation.targetTableId);
            if (!sourceTable || !targetTable) continue;

            const { sourceSide, targetSide } = getRelationSides(
                sourceTable,
                targetTable,
                dragOffsets,
            );

            const src = getAnchorPoint(
                sourceTable,
                relation.sourceColumnId,
                sourceSide,
                dragOffsets,
            );
            const tgt = getAnchorPoint(
                targetTable,
                relation.targetColumnId,
                targetSide,
                dragOffsets,
            );

            drawRelationPath(ctx, src, tgt, sourceSide, relation);
        }
    }, [tables, relations, viewport, dragOffsets]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full pointer-events-none"
            style={{ zIndex: 1 }}
        />
    );
};
