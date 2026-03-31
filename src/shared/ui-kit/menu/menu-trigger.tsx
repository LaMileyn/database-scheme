import { type ReactNode } from 'react';
import { useMenuContext } from './menu-context';

interface MenuTriggerProps {
    children: ReactNode;
}

export const MenuTrigger = ({ children }: MenuTriggerProps) => {
    const { setOpen, isOpen } = useMenuContext();
    return (
        <div className="contents" onClick={() => setOpen(!isOpen)}>
            {children}
        </div>
    );
};
