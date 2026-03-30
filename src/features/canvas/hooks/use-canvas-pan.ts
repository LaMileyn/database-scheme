import { useCallback } from 'react';
import { useCanvasActions } from '../store/canvas-slice';
import { useDraggingNode } from '../../../shared/hooks/use-dragging-node';

export const useCanvasPan = () => {
    const { pan } = useCanvasActions();

    return useDraggingNode({
        stopPropagation: false,
        onDrag: useCallback(({ dx, dy }) => pan({ dx, dy }), [pan]),
    });
};
