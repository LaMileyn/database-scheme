import { TbGripVertical } from 'react-icons/tb';
import { FiKey, FiTrash2 } from 'react-icons/fi';
import { cn } from '@/shared/utils/cn';
import { useDraggingNode } from '@/shared/hooks/use-dragging-node';
import { useInputState } from '@/shared/hooks/use-input-state';
import { useInputKeyPressHandler } from '@/shared/hooks/use-input-key-press-handler';
import { TextField } from '@/shared/ui-kit/text-field';
import { IconButton } from '@/shared/ui-kit/button';
import { Select } from '@/shared/ui-kit/select';
import { Menu } from '@/shared/ui-kit/menu';
import { useUpdateColumn } from '@/features/table/core/use-cases/use-update-column';
import { useDeleteColumn } from '@/features/table/core/use-cases/use-delete-column';
import {
  COLUMN_TYPE_OPTIONS,
  createConfigByType,
} from '@/features/table/core/utils/column-type/column-type-options';
import type { TColumn } from '@/features/table/core/model/column-models';

const COLUMN_ROW_HEIGHT = 36;

interface ColumnRowProps {
  column: TColumn;
  tableId: string;
  isDragged: boolean;
  dragShift: number;
  onDragStart: () => void;
  onDragMove: (dy: number) => void;
  onDragEnd: (totalDy: number) => void;
}

export const ColumnRow = ({
  column,
  tableId,
  isDragged,
  dragShift,
  onDragStart,
  onDragMove,
  onDragEnd,
}: ColumnRowProps) => {
  const { updateTableColumn } = useUpdateColumn();
  const { deleteColumn } = useDeleteColumn();

  const nameInput = useInputState(column.name);

  const { onPointerDown, onPointerMove, onPointerUp, dragOffset } = useDraggingNode({
    stopPropagation: true,
    onDragStart,
    onDrag: ({ dy }) => onDragMove(dy),
    onDragEnd: ({ dy }) => onDragEnd(dy),
  });

  const translateY = isDragged ? (dragOffset?.dy ?? 0) : dragShift;

  const commitName = () => {
    const trimmed = nameInput.value.trim();
    if (!trimmed || trimmed === column.name) return;
    updateTableColumn({ tableId, column: { ...column, name: trimmed } });
  };

  const handleKeyPress = useInputKeyPressHandler({
    Enter: commitName,
    Escape: () => nameInput.setValue(column.name),
  });

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateTableColumn({
      tableId,
      column: { ...column, config: createConfigByType(e.target.value) },
    });
  };

  return (
    <div
      className={cn(
        'flex items-center gap-0.5 px-1 select-none hover:bg-accent/50 rounded',
        isDragged && 'opacity-50 z-10',
      )}
      style={{
        height: COLUMN_ROW_HEIGHT,
        transform: `translateY(${translateY}px)`,
        transition: isDragged ? undefined : 'transform 150ms ease',
      }}
    >
      <div
        className="cursor-grab active:cursor-grabbing touch-none text-muted-foreground shrink-0"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <TbGripVertical size={14} />
      </div>
      <TextField
        value={nameInput.value}
        onChange={nameInput.onChange}
        onBlur={commitName}
        onKeyDown={handleKeyPress}
        variant="outline"
        size="sm"
        radius="sm"
        className="min-w-0 flex-1"
      />
      <Select
        value={column.config.type}
        onChange={handleTypeChange}
        options={COLUMN_TYPE_OPTIONS}
        variant="outline"
        size="sm"
        radius="sm"
        className="w-24 shrink-0"
      />
      <IconButton
        icon={
          <span className={cn('text-xs font-medium', !column.nullable && 'opacity-30')}>N</span>
        }
        aria-label="Toggle nullable"
        hint={column.nullable ? 'Nullable' : 'Not null'}
        size="sm"
        variant="square"
        onClick={() =>
          updateTableColumn({
            tableId,
            column: { ...column, nullable: !column.nullable },
          })
        }
      />
      <IconButton
        icon={<FiKey size={12} />}
        aria-label="Toggle primary key"
        hint={column.isPrimaryKey ? 'Primary key' : 'Not primary key'}
        size="sm"
        variant="square"
        className={cn(column.isPrimaryKey && 'text-orange-400')}
        onClick={() =>
          updateTableColumn({
            tableId,
            column: { ...column, isPrimaryKey: !column.isPrimaryKey },
          })
        }
      />
      <Menu animation="fade">
        <Menu.Trigger>
          <IconButton
            icon={<span className="text-base leading-none">⋯</span>}
            aria-label="Действия с полем"
            size="sm"
            variant="square"
          />
        </Menu.Trigger>
        <Menu.Content>
          <Menu.Item
            variant="destructive"
            rightSlot={<FiTrash2 size={14} />}
            onClick={() => deleteColumn({ tableId, columnId: column.id })}
          >
            Удалить поле
          </Menu.Item>
        </Menu.Content>
      </Menu>
    </div>
  );
};
