import { useRef, useState } from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { IconButton } from '../../../../../shared/ui-kit/Button/IconButton';
import { useViewportSelector, useCanvasActions } from '../../../../../app/store/canvas-slice';
import { MIN_SCALE, MAX_SCALE, ZOOM_STEPS } from '../../../core/model/canvas-models';

export const CanvasToolbar = () => {
    const viewport = useViewportSelector();
    const { zoom, resetViewport } = useCanvasActions();
    const containerRef = useRef<HTMLDivElement>(null);
    const [editingZoom, setEditingZoom] = useState(false);
    const [zoomInput, setZoomInput] = useState('');

    const getCenter = () => {
        const rect = containerRef.current?.closest('.canvas-root')?.getBoundingClientRect();
        return {
            originX: rect ? rect.width / 2 : window.innerWidth / 2,
            originY: rect ? rect.height / 2 : window.innerHeight / 2,
        };
    };

    const zoomToScale = (newScale: number) => {
        const { originX, originY } = getCenter();
        const delta = newScale / viewport.scale - 1;
        zoom({ delta, originX, originY });
    };

    const handleZoomIn = () => {
        const next = ZOOM_STEPS.find((s) => s > viewport.scale);
        if (next !== undefined) zoomToScale(next);
    };

    const handleZoomOut = () => {
        const next = [...ZOOM_STEPS].reverse().find((s) => s < viewport.scale);
        if (next !== undefined) zoomToScale(next);
    };

    const handlePercentClick = () => {
        setZoomInput(Math.round(viewport.scale * 100).toString());
        setEditingZoom(true);
    };

    const commitZoom = () => {
        const parsed = parseInt(zoomInput, 10);
        if (!isNaN(parsed) && parsed > 0) {
            const target = parsed / 100;
            const nearest = ZOOM_STEPS.reduce((prev, curr) =>
                Math.abs(curr - target) < Math.abs(prev - target) ? curr : prev,
            );
            zoomToScale(nearest);
        }
        setEditingZoom(false);
    };

    const handleZoomInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') commitZoom();
        if (e.key === 'Escape') setEditingZoom(false);
    };

    const percent = Math.round(viewport.scale * 100);

    return (
        <div
            ref={containerRef}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 rounded-xl bg-sidebar-background border border-border shadow-lg px-2 py-1.5"
            onPointerDown={(e) => e.stopPropagation()}
        >
            <IconButton
                icon={<FiMinus size={16} />}
                aria-label="Zoom out"
                size="sm"
                variant="square"
                onClick={handleZoomOut}
                disabled={viewport.scale <= MIN_SCALE}
            />

            {editingZoom ? (
                <input
                    autoFocus
                    value={zoomInput}
                    onChange={(e) => setZoomInput(e.target.value)}
                    onBlur={commitZoom}
                    onKeyDown={handleZoomInputKeyDown}
                    className="w-14 text-center text-sm bg-transparent outline-none border-b border-primary"
                />
            ) : (
                <button
                    className="w-14 text-center text-sm tabular-nums hover:bg-accent rounded-md py-1 cursor-pointer transition-colors"
                    onClick={handlePercentClick}
                    onDoubleClick={() => resetViewport()}
                    title="Нажми чтобы ввести, двойной клик — сбросить"
                >
                    {percent}%
                </button>
            )}

            <IconButton
                icon={<FiPlus size={16} />}
                aria-label="Zoom in"
                size="sm"
                variant="square"
                onClick={handleZoomIn}
                disabled={viewport.scale >= MAX_SCALE}
            />
        </div>
    );
};
