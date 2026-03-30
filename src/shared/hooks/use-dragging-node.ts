import { useRef, useCallback, useEffect, useState } from 'react';

interface UseDraggingNodeOptions {
  scale?: number;
  stopPropagation?: boolean;
  onDragStart?: () => void;
  onDrag?: (delta: { dx: number; dy: number }) => void;
  onDragEnd?: (totalDelta: { dx: number; dy: number }) => void | Promise<void>;
}

export const useDraggingNode = ({
  scale = 1,
  stopPropagation = true,
  onDragStart,
  onDrag,
  onDragEnd,
}: UseDraggingNodeOptions) => {
  const isDragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const accumDelta = useRef({ dx: 0, dy: 0 });
  const scaleRef = useRef(scale);
  useEffect(() => { scaleRef.current = scale; }, [scale]);

  const [dragOffset, setDragOffset] = useState<{ dx: number; dy: number } | null>(null);

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0) return;
      if (stopPropagation) e.stopPropagation();
      isDragging.current = true;
      lastPos.current = { x: e.clientX, y: e.clientY };
      accumDelta.current = { dx: 0, dy: 0 };
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragOffset({ dx: 0, dy: 0 });
      onDragStart?.();
    },
    [stopPropagation, onDragStart],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging.current) return;
      const dx = (e.clientX - lastPos.current.x) / scaleRef.current;
      const dy = (e.clientY - lastPos.current.y) / scaleRef.current;
      lastPos.current = { x: e.clientX, y: e.clientY };
      accumDelta.current.dx += dx;
      accumDelta.current.dy += dy;
      setDragOffset({ ...accumDelta.current });
      onDrag?.({ dx, dy });
    },
    [onDrag],
  );

  const onPointerUp = useCallback(async () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    await onDragEnd?.(accumDelta.current);
    setDragOffset(null);
  }, [onDragEnd]);

  return { onPointerDown, onPointerMove, onPointerUp, dragOffset, isDragging: dragOffset !== null };
};
