import { useCallback, useRef } from 'react';
import { useCanvasActions } from '../../../app/store/canvas-slice';

export const useCanvasZoom = () => {
  const { zoom } = useCanvasActions();
  const containerRef = useRef<HTMLDivElement>(null);

  const onWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      e.preventDefault();

      // Коэффицент чувствительности - на сколько нужно изменить зум
      const delta = -e.deltaY * 0.001;
      const rect = containerRef.current?.getBoundingClientRect();
      const originX = rect ? e.clientX - rect.left : e.clientX;
      const originY = rect ? e.clientY - rect.top : e.clientY;

      zoom({ delta, originX, originY });
    },
    [zoom],
  );

  return { containerRef, onWheel };
};
