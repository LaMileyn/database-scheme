import type { PropsWithChildren } from 'react';

export const TabContentLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex w-xl h-full flex-col border-r border-border bg-background">
      <div className="p-2 text-sm text-muted-foreground">{children}</div>
    </div>
  );
};
