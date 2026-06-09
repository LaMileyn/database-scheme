import { FiKey } from 'react-icons/fi';
import { LuTable2 } from 'react-icons/lu';
import { memo } from 'react';
import { cn } from '@/shared/utils/cn';
import type { TTableNode } from '../../../core/model/table-models';
import { useTableDrag } from '../../../hooks/use-table-drag';
import { TABLE_HEADER_HEIGHT, TABLE_ROW_HEIGHT } from '../../../core/model/table-layout';
import { ConnectionDot } from './connection-dot';
import { useIsHoveredTarget } from '../../../../relation/store/draft-relation-slice';

interface TableNodeProps {
  table: TTableNode;
}

export const TableNode = memo(({ table }: TableNodeProps) => {
  const headerColor = table.color ?? 'hsl(var(--primary))';
  const { onPointerDown, onPointerMove, onPointerUp, dragOffset } = useTableDrag(table);
  const isTarget = useIsHoveredTarget(table.id);

  const x = table.position.x + (dragOffset?.dx ?? 0);
  const y = table.position.y + (dragOffset?.dy ?? 0);

  return (
    <div
      className="absolute select-none group"
      style={{ transform: `translate(${x}px, ${y}px)`, zIndex: table.zIndex }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      {/* relative wrapper — dots are positioned relative to this, outside overflow-hidden */}
      <div className="relative">
        <div className={cn(
          'min-w-50 rounded-md overflow-hidden shadow-lg border cursor-grab active:cursor-grabbing transition-colors',
          isTarget ? 'border-brand' : 'border-border group-hover:border-brand',
        )}>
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
        {/* Connection dots — outside overflow-hidden, visible on hover */}
        {table.columns.map((column, i) => {
          const top = TABLE_HEADER_HEIGHT + i * TABLE_ROW_HEIGHT + TABLE_ROW_HEIGHT / 2 - 6;
          return (
            <div key={column.id}>
              <ConnectionDot tableId={table.id} columnId={column.id} side="left" top={top} forceVisible={isTarget} />
              <ConnectionDot tableId={table.id} columnId={column.id} side="right" top={top} forceVisible={isTarget} />
            </div>
          );
        })}
      </div>
    </div>
  );
});
