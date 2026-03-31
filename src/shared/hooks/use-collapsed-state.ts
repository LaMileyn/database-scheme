import { useState } from 'react';

export const useCollapsedState = () => {
    const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

    const toggle = (id: string) =>
        setCollapsed((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });

    const isCollapsed = (id: string) => collapsed.has(id);

    return { isCollapsed, toggle };
};
