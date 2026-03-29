import { useViewportSelector } from '../../../../../app/store/canvas-slice';
import { useCanvasGrid } from '../../../hooks/use-canvas-grid';

export const GridLayer = () => {
    const viewport = useViewportSelector();
    const canvasRef = useCanvasGrid(viewport);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full"
            style={{ zIndex: 0 }}
        />
    );
};
