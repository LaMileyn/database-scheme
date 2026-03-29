import { useRef, useCallback } from 'react';
import { useCanvasActions } from '../../../app/store/canvas-slice';

export const useCanvasPan = () => {
    const { pan } = useCanvasActions();
    const isDragging = useRef(false);
    const lastPos = useRef({ x: 0, y: 0 });

    const onPointerDown = useCallback(
        (e: React.PointerEvent<HTMLDivElement>) => {
            if (e.button !== 0) return;
            isDragging.current = true;
            lastPos.current = { x: e.clientX, y: e.clientY };
            e.currentTarget.setPointerCapture(e.pointerId);
        },
        [],
    );

    const onPointerMove = useCallback(
        (e: React.PointerEvent<HTMLDivElement>) => {
            if (!isDragging.current) return;
            const dx = e.clientX - lastPos.current.x;
            const dy = e.clientY - lastPos.current.y;
            lastPos.current = { x: e.clientX, y: e.clientY };
            pan({ dx, dy });
        },
        [pan],
    );

    const onPointerUp = useCallback(() => {
        isDragging.current = false;
    }, []);

    return { onPointerDown, onPointerMove, onPointerUp };
};
