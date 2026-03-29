import { useState, useCallback } from 'react';

export const useTabs = <T extends string>(defaultTab?: T) => {
    const [activeTab, setActiveTab] = useState<T | null>(defaultTab ?? null);

    const selectTab = useCallback((tab: T) => setActiveTab(tab), []);

    const toggleTab = useCallback(
        (tab: T) => setActiveTab((prev) => (prev === tab ? null : tab)),
        [],
    );

    const isActive = useCallback((tab: T) => activeTab === tab, [activeTab]);

    const reset = useCallback(() => setActiveTab(null), []);

    return { activeTab, selectTab, toggleTab, isActive, reset };
};
