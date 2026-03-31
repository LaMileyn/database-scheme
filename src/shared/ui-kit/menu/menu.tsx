import { useState, useRef, type ReactNode } from 'react';
import { MenuContext, type TMenuAnimation } from './menu-context';
import { MenuTrigger } from './menu-trigger';
import { MenuContent } from './menu-content';
import { MenuItem } from './menu-item';
import { MenuSeparator } from './menu-separator';
import { SubMenu, SubMenuTrigger, SubMenuContent } from './menu-submenu';

interface MenuProps {
  children: ReactNode;
  animation?: TMenuAnimation;
}

export const MenuRoot = ({ children, animation = 'fade' }: MenuProps) => {
  const [isOpen, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  return (
    <MenuContext.Provider value={{ isOpen, setOpen, animation, rootRef }}>
      <div ref={rootRef} className="inline-flex">
        {children}
      </div>
    </MenuContext.Provider>
  );
};

export const Menu = Object.assign(MenuRoot, {
  Trigger: MenuTrigger,
  Content: MenuContent,
  Item: MenuItem,
  Separator: MenuSeparator,
  SubMenu,
  SubMenuTrigger,
  SubMenuContent,
});
