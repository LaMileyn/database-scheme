type WithZIndex = { id: string; zIndex: number };

export const bringToFront = <T extends WithZIndex>(
    items: T[],
    { id, maxZIndex }: { id: string; maxZIndex: number },
): { items: T[]; maxZIndex: number } => {
    const newMax = maxZIndex + 1;
    return {
        items: items.map((item) => (item.id === id ? { ...item, zIndex: newMax } : item)),
        maxZIndex: newMax,
    };
};
