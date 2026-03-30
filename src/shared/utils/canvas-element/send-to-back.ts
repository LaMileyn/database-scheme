type WithZIndex = { id: string; zIndex: number };

export const sendToBack = <T extends WithZIndex>(
    items: T[],
    { id, minZIndex }: { id: string; minZIndex: number },
): { items: T[]; minZIndex: number } => {
    const newMin = minZIndex - 1;
    return {
        items: items.map((item) => (item.id === id ? { ...item, zIndex: newMin } : item)),
        minZIndex: newMin,
    };
};
