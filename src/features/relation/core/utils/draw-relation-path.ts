import type { TPoint } from '../../../canvas/core/model/canvas-models';
import type { TRelation } from '../model/relation-models';

const MARGIN = 40;

export const drawRelationPath = (
    ctx: CanvasRenderingContext2D,
    src: TPoint,
    tgt: TPoint,
    sourceSide: 'left' | 'right',
    relation: TRelation,
): void => {
    ctx.beginPath();
    ctx.strokeStyle = relation.color ?? '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.setLineDash(relation.lineStyle === 'dashed' ? [6, 3] : []);

    const overlapsRight = sourceSide === 'right' && tgt.x < src.x + MARGIN;
    const overlapsLeft = sourceSide === 'left' && tgt.x > src.x - MARGIN;

    if (overlapsRight || overlapsLeft) {
        const exitX =
            sourceSide === 'right'
                ? Math.max(src.x, tgt.x) + MARGIN
                : Math.min(src.x, tgt.x) - MARGIN;

        ctx.moveTo(src.x, src.y);
        ctx.lineTo(exitX, src.y);
        ctx.lineTo(exitX, tgt.y);
        ctx.lineTo(tgt.x, tgt.y);
    } else {
        const midX = (src.x + tgt.x) / 2;
        ctx.moveTo(src.x, src.y);
        ctx.lineTo(midX, src.y);
        ctx.lineTo(midX, tgt.y);
        ctx.lineTo(tgt.x, tgt.y);
    }

    ctx.stroke();
    ctx.setLineDash([]);
};
