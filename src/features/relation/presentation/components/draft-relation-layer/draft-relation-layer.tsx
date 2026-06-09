import { useEffect, useRef } from 'react';
import { useViewportSelector } from '../../../../canvas/store/canvas-slice';
import { useTablesSelector, useDragOffsetsSelector } from '../../../../table/store/tables-slice';
import { useDraftRelationSelector } from '../../../store/draft-relation-slice';
import { getAnchorPoint } from '../../../core/utils/get-anchor-point';

const getBrandColor = () => {
    const val = getComputedStyle(document.documentElement).getPropertyValue('--brand').trim();
    return val ? `hsl(${val})` : '#ec4899';
};

export const DraftRelationLayer = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const draft = useDraftRelationSelector();
    const tables = useTablesSelector();
    const dragOffsets = useDragOffsetsSelector();
    const viewport = useViewportSelector();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (!draft) return;

        const sourceTable = tables.find((t) => t.id === draft.sourceTableId);
        if (!sourceTable) return;

        ctx.setTransform(
            viewport.scale,
            0,
            0,
            viewport.scale,
            viewport.translateX,
            viewport.translateY,
        );

        const src = getAnchorPoint(sourceTable, draft.sourceColumnId, draft.sourceSide, dragOffsets);
        const tgt = { x: draft.currentX, y: draft.currentY };

        const color = getBrandColor();
        const dist = Math.hypot(tgt.x - src.x, tgt.y - src.y);
        const cp = Math.min(dist / 2, 100) * (draft.sourceSide === 'right' ? 1 : -1);

        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 3]);
        ctx.moveTo(src.x, src.y);
        ctx.bezierCurveTo(src.x + cp, src.y, tgt.x - cp, tgt.y, tgt.x, tgt.y);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.arc(tgt.x, tgt.y, 4 / viewport.scale, 0, Math.PI * 2);
        ctx.fill();
    }, [draft, tables, dragOffsets, viewport]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full pointer-events-none"
            style={{ zIndex: 2 }}
        />
    );
};
