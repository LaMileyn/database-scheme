import { type ReactNode } from 'react';
import { ESidebarTab } from './constants';

interface SidebarTabContentProps {
    activeTab: ESidebarTab | null;
}

const CONTENT_MAP: Record<ESidebarTab, ReactNode> = {
    [ESidebarTab.DBML]: <div className="p-4 text-sm text-muted-foreground">DBML редактор</div>,
    [ESidebarTab.Agent]: <div className="p-4 text-sm text-muted-foreground">Агент</div>,
    [ESidebarTab.Tables]: <div className="p-4 text-sm text-muted-foreground">Таблицы</div>,
    [ESidebarTab.Relations]: <div className="p-4 text-sm text-muted-foreground">Ссылки</div>,
    [ESidebarTab.CustomTypes]: (
        <div className="p-4 text-sm text-muted-foreground">Пользовательские типы</div>
    ),
    [ESidebarTab.Visual]: (
        <div className="p-4 text-sm text-muted-foreground">Визуальные элементы</div>
    ),
};

export const SidebarTabContent = ({ activeTab }: SidebarTabContentProps) => {
    if (!activeTab) return null;

    return (
        <div className="flex h-full w-72 flex-col border-r border-border bg-background">
            {CONTENT_MAP[activeTab]}
        </div>
    );
};
