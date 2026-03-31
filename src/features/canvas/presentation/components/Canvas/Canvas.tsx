import { type ReactNode } from 'react';
import { useCanvasPan } from '../../../hooks/use-canvas-pan';
import { useCanvasZoom } from '../../../hooks/use-canvas-zoom';
import { GridLayer } from './grid-layer';
import { HtmlLayer } from './html-layer';
import { CanvasToolbar } from '../canvas-toolbar/canvas-toolbar';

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
            <HtmlLayer>{children}</HtmlLayer>
            <CanvasToolbar />
        </div>
    );
};
