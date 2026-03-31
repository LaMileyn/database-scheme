import { createContext, useContext, type RefObject } from 'react';

export type TMenuAnimation = 'fade' | 'slide-down' | 'slide-up' | 'scale' | 'none';

interface TMenuContext {
    isOpen: boolean;
    setOpen: (v: boolean) => void;
    animation: TMenuAnimation;
    rootRef: RefObject<HTMLDivElement | null>;
}

export const MenuContext = createContext<TMenuContext | null>(null);

export const useMenuContext = (): TMenuContext => {
    const ctx = useContext(MenuContext);
    if (!ctx) throw new Error('useMenuContext must be used within <Menu>');
    return ctx;
};

interface TSubMenuContext {
    isOpen: boolean;
    setOpen: (v: boolean) => void;
    animation: TMenuAnimation;
}

export const SubMenuContext = createContext<TSubMenuContext | null>(null);

export const useSubMenuContext = (): TSubMenuContext => {
    const ctx = useContext(SubMenuContext);
    if (!ctx) throw new Error('useSubMenuContext must be used within <Menu.SubMenu>');
    return ctx;
};
