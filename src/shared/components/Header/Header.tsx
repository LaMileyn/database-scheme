import { type ReactNode } from 'react';
import { HeaderLogo } from './header-logo';
import { HeaderNav } from './header-nav';
import { HeaderActions } from './header-actions';

interface HeaderProps {
  centerSlot?: ReactNode;
}

export const Header = ({ centerSlot }: HeaderProps) => (
  <header className="flex h-11 items-center justify-between border-b border-border bg-background shrink-0">
    <div className="flex items-center">
      <HeaderLogo />
      <HeaderNav />
    </div>
    <div className="flex-1 flex items-center justify-center px-4">{centerSlot}</div>
    <HeaderActions />
  </header>
);
