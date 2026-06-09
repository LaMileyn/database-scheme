import { type ReactNode } from 'react';
import { useCanvasPan } from '../../../hooks/use-canvas-pan';
import { useCanvasZoom } from '../../../hooks/use-canvas-zoom';
import { GridLayer } from './grid-layer';
import { HtmlLayer } from './html-layer';
import { CanvasToolbar } from '../canvas-toolbar/canvas-toolbar';
import { RelationsLayer } from '../../../../relation/presentation/components/relations-layer/relations-layer';
import { DraftRelationLayer } from '../../../../relation/presentation/components/draft-relation-layer/draft-relation-layer';

interface CanvasProps {
    children?: ReactNode;
}

export const Canvas = ({ children }: CanvasProps) => {
    const { onPointerDown, onPointerMove, onPointerUp } = useCanvasPan();
    const { containerRef, onWheel } = useCanvasZoom();

    return (
        <div
            ref={containerRef}
            className="canvas-root relative h-full w-full cursor-grab overflow-hidden active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onWheel={onWheel}
        >
            <GridLayer />
            <RelationsLayer />
            <DraftRelationLayer />
            <HtmlLayer>{children}</HtmlLayer>
            <CanvasToolbar />
        </div>
    );
};
