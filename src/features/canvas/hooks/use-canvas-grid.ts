import { useEffect, useRef } from 'react';
import type { TViewport } from '../core/model/canvas-models';
import { drawDotGrid } from '../core/utils/grid/draw-dot-grid';

export const useCanvasGrid = (viewport: TViewport) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rafRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const syncSize = () => {
            const { width, height } = canvas.getBoundingClientRect();
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
            }
        };

        const draw = () => {
            syncSize();
            drawDotGrid(ctx, viewport, canvas.width, canvas.height);
            rafRef.current = requestAnimationFrame(draw);
        };

        rafRef.current = requestAnimationFrame(draw);

        const ro = new ResizeObserver(syncSize);
        ro.observe(canvas);

        return () => {
            cancelAnimationFrame(rafRef.current);
            ro.disconnect();
        };
    }, [viewport]);

    return canvasRef;
};
