import { type ReactNode } from 'react';
import { useCanvasPan } from '../../../hooks/use-canvas-pan';
import { useCanvasZoom } from '../../../hooks/use-canvas-zoom';
import { GridLayer } from './grid-layer';
import { HtmlLayer } from './html-layer';
import { CanvasToolbar } from '../canvas-toolbar/canvas-toolbar';
import { CanvasActionsToolbar } from '../canvas-actions-toolbar/canvas-actions-toolbar';

interface CanvasProps {
    diagramId: string;
    children?: ReactNode;
}

export const Canvas = ({ diagramId, children }: CanvasProps) => {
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
            <HtmlLayer>{children}</HtmlLayer>
            <CanvasToolbar />
            <CanvasActionsToolbar diagramId={diagramId} />
        </div>
    );
};
