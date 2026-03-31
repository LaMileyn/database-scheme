import { useState, useMemo } from 'react';
import { getTargetIndex } from '../utils/list-reorder/get-target-index';
import { getDragShift } from '../utils/list-reorder/get-drag-shift';

interface DragState {
  id: string;
  fromIndex: number;
  cumulativeDy: number;
}

interface UseDraggingVerticalListOptions<T extends { id: string }> {
  items: T[];
  itemHeight: number;
}

interface ItemDragProps {
  isDragged: boolean;
  dragShift: number;
  onDragStart: () => void;
  onDragMove: (dy: number) => void;
  onDragEnd: (totalDy: number) => void;
}

export const useDraggingVerticalList = <T extends { id: string }>({
  items,
  itemHeight,
}: UseDraggingVerticalListOptions<T>) => {
  const [order, setOrder] = useState<string[]>([]);
  const [dragState, setDragState] = useState<DragState | null>(null);

  const orderedItems = useMemo(() => {
    const itemMap = new Map(items.map((item) => [item.id, item]));
    const inOrder = order.filter((id) => itemMap.has(id)).map((id) => itemMap.get(id)!);
    const missing = items.filter((item) => !order.includes(item.id));
    return [...inOrder, ...missing];
  }, [items, order]);

  const currentTargetIndex = useMemo(() => {
    return dragState
      ? getTargetIndex(dragState.fromIndex, dragState.cumulativeDy, itemHeight, orderedItems.length)
      : null;
  }, [dragState, itemHeight, orderedItems.length]);

  const getItemProps = (id: string, index: number): ItemDragProps => ({
    isDragged: dragState?.id === id,
    dragShift:
      dragState && currentTargetIndex !== null
        ? getDragShift(index, dragState.fromIndex, currentTargetIndex, itemHeight)
        : 0,
    onDragStart: () => setDragState({ id, fromIndex: index, cumulativeDy: 0 }),
    onDragMove: (dy) =>
      setDragState((prev) => (prev ? { ...prev, cumulativeDy: prev.cumulativeDy + dy } : null)),
    onDragEnd: (totalDy) => {
      setDragState((prev) => {
        if (!prev) return null;
        const toIndex = getTargetIndex(prev.fromIndex, totalDy, itemHeight, orderedItems.length);
        const newOrder = orderedItems.map((item) => item.id);
        const [item] = newOrder.splice(prev.fromIndex, 1);
        newOrder.splice(toIndex, 0, item);
        setOrder(newOrder);
        return null;
      });
    },
  });

  return { orderedItems, getItemProps };
};
