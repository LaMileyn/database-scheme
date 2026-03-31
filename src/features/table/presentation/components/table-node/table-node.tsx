import { FiKey } from 'react-icons/fi';
import { LuTable2 } from 'react-icons/lu';
import type { TTableNode } from '../../../core/model/table-models';
import { useTableDrag } from '../../../hooks/use-table-drag';
import { memo } from 'react';

interface TableNodeProps {
  table: TTableNode;
}

export const TableNode = memo(({ table }: TableNodeProps) => {
  const headerColor = table.color ?? 'hsl(var(--primary))';
  const { onPointerDown, onPointerMove, onPointerUp, dragOffset } = useTableDrag(table);

  const x = table.position.x + (dragOffset?.dx ?? 0);
  const y = table.position.y + (dragOffset?.dy ?? 0);

  return (
    <div
      className="absolute min-w-50 rounded-md overflow-hidden shadow-lg border border-border select-none cursor-grab active:cursor-grabbing"
      style={{
        transform: `translate(${x}px, ${y}px)`,
        zIndex: table.zIndex,
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-card">
        <LuTable2 size={14} style={{ color: headerColor }} className="shrink-0" />
        <span className="text-sm font-medium text-foreground">{table.name}</span>
      </div>
      <div className="bg-card">
        {table.columns.map((column) => (
          <div
            key={column.id}
            className="flex items-center justify-between px-3 py-1.5 text-xs border-b border-border/50 last:border-0"
          >
            <span className="flex items-center gap-1.5 text-foreground">
              {column.isPrimaryKey && <FiKey size={10} className="text-yellow-500 shrink-0" />}
              {column.name}
            </span>
            <span className="text-muted-foreground">{column.config.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
});
