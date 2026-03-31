import {
  FiChevronDown,
  FiChevronRight,
  FiMoreVertical,
  FiEdit2,
  FiPlus,
  FiList,
  FiCopy,
  FiTrash2,
  FiCrosshair,
} from 'react-icons/fi';
import { TbGripVertical } from 'react-icons/tb';
import { cn } from '@/shared/utils/cn';
import { useDraggingNode } from '@/shared/hooks/use-dragging-node';
import { IconButton } from '@/shared/ui-kit/button';
import { Menu } from '@/shared/ui-kit/menu';
import type { TTableNode } from '@/features/table/core/model/table-models';
import { TableName } from './components/table-name/table-name';
import { TableCardExpanded } from './table-card-expanded';
import { useExpandedState } from '@/shared/hooks/use-expanded-state';

interface TableCardProps {
  table: TTableNode;
  isDragged: boolean;
  dragShift: number;
  onDragStart: () => void;
  onDragMove: (dy: number) => void;
  onDragEnd: (totalDy: number) => void;
}

export const TableCard = ({
  table,
  isDragged,
  dragShift,
  onDragStart,
  onDragMove,
  onDragEnd,
}: TableCardProps) => {
  const { onPointerDown, onPointerMove, onPointerUp, dragOffset } = useDraggingNode({
    onDragStart,
    onDrag: ({ dy }) => onDragMove(dy),
    onDragEnd: ({ dy }) => onDragEnd(dy),
  });

  const { contentRef, isExpanded, toggle } = useExpandedState();

  const translateY = isDragged ? (dragOffset?.dy ?? 0) : dragShift;

  return (
    <div
      className={cn(
        isDragged && 'opacity-50 z-10',
        'border-l-2 border-brand rounded border-b-2 border-b-border',
      )}
      style={{
        transform: `translateY(${translateY}px)`,
        transition: isDragged ? undefined : 'transform 150ms ease',
      }}
    >
      <div className="flex h-10 items-center gap-1 rounded px-1 select-none hover:bg-accent/50">
        <div
          className="cursor-grab active:cursor-grabbing touch-none text-muted-foreground shrink-0"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
          <TbGripVertical size={16} />
        </div>

        <button
          className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
          onClick={toggle}
        >
          {isExpanded ? <FiChevronRight size={14} /> : <FiChevronDown size={14} />}
        </button>
        <TableName tableName={table.name} />
        <IconButton
          icon={<FiCrosshair size={14} />}
          aria-label="Найти на холсте"
          hint="Найти на холсте"
          size="sm"
          variant="square"
          onClick={() => {}}
        />

        <IconButton
          icon={<FiEdit2 size={14} />}
          aria-label="Переименовать"
          hint="Переименовать"
          size="sm"
          variant="square"
          // onClick={startEditing}
        />
        <Menu animation="fade">
          <Menu.Trigger>
            <IconButton
              icon={<FiMoreVertical size={14} />}
              aria-label="Действия"
              hint="Действия"
              size="sm"
              variant="square"
            />
          </Menu.Trigger>
          <Menu.Content>
            <Menu.Item rightSlot={<FiEdit2 size={14} />} onClick={() => {}}>
              Изменить схему
            </Menu.Item>
            <Menu.Item rightSlot={<FiPlus size={14} />} onClick={() => {}}>
              Добавить поле
            </Menu.Item>
            <Menu.Item rightSlot={<FiList size={14} />} onClick={() => {}}>
              Добавить индекс
            </Menu.Item>
            <Menu.Separator />
            <Menu.Item rightSlot={<FiCopy size={14} />} onClick={() => {}}>
              Создать копию
            </Menu.Item>
            <Menu.Item variant="destructive" rightSlot={<FiTrash2 size={14} />} onClick={() => {}}>
              Удалить таблицу
            </Menu.Item>
          </Menu.Content>
        </Menu>
      </div>
      <div ref={contentRef}>
        <TableCardExpanded table={table} />
      </div>
    </div>
  );
};
