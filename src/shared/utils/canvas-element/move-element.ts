type WithPosition = { id: string; position: { x: number; y: number } };

export const moveElement = <T extends WithPosition>(
  items: T[],
  { id, x, y }: { id: string; x: number; y: number },
): T[] => items.map((item) => (item.id === id ? { ...item, position: { x, y } } : item));
