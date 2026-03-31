import { TbTablePlus } from 'react-icons/tb';
import { useGetTables } from '@/features/table/core/use-cases/use-get-tables';
import { useDiagramId } from '@/shared/hooks/use-diagram-id';
import { useDraggingVerticalList } from '@/shared/hooks/use-dragging-vertical-list';
import { useInputState } from '@/shared/hooks/use-input-state';
import { Button } from '@/shared/ui-kit/button';
import { TableCard } from './table-card/table-card';
import { TextField } from '@/shared/ui-kit/text-field';
import { memo } from 'react';

const CARD_HEIGHT = 40;

export const TablesTab = memo(() => {
  const diagramId = useDiagramId();
  const { data: tables } = useGetTables(diagramId);

  const filter = useInputState();

  const { orderedItems, getItemProps } = useDraggingVerticalList({
    items: tables,
    itemHeight: CARD_HEIGHT,
  });

  return (
    <div className="flex flex-col gap-2 p-2">
      <div className="flex items-center gap-2 justify-between">
        <TextField
          value={filter.value}
          fullWidth
          onChange={filter.onChange}
          size={'md'}
          placeholder="Введите название таблицы"
        />
        <Button text="Добавить" leftSlot={<TbTablePlus size={16} />} size="sm" variant="primary" />
      </div>

      <div className="relative flex flex-col gap-2">
        {orderedItems.map((table, index) => (
          <TableCard key={table.id} table={table} {...getItemProps(table.id, index)} />
        ))}
      </div>
    </div>
  );
});
