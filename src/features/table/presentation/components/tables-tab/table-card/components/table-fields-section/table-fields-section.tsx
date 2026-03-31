import { FiColumns, FiPlus } from 'react-icons/fi';
import { useExpandedState } from '@/shared/hooks/use-expanded-state';
import { useAddColumn } from '@/features/table/core/use-cases/use-add-column';
import { createBaseColumn } from '@/features/table/core/utils/create-column/create-base-column';
import type { TTableNode } from '@/features/table/core/model/table-models';
import { Button } from '@/shared/ui-kit/button';
import { useDraggingVerticalList } from '@/shared/hooks/use-dragging-vertical-list';
import { memo } from 'react';
import { SectionHeader } from '../section-header/section-header';
import { ColumnRow } from './column-row/column-row';

const COLUMN_HEIGHT = 36;

interface TableCardExpandedProps {
  table: TTableNode;
}

export const TableFieldsSection = memo(({ table }: TableCardExpandedProps) => {
  const { orderedItems, getItemProps } = useDraggingVerticalList({
    items: table.columns,
    itemHeight: COLUMN_HEIGHT,
  });

  const {
    isExpanded: fieldsExpanded,
    toggle: toggleFields,
    contentRef: fieldsRef,
  } = useExpandedState(true);

  const { addColumnToTable } = useAddColumn();

  return (
    <div className="pb-1">
      <SectionHeader
        title="Поля"
        icon={<FiColumns size={12} />}
        isExpanded={fieldsExpanded}
        onToggle={toggleFields}
      />
      <div ref={fieldsRef}>
        <div
          className="relative flex flex-col"
          style={{ height: orderedItems.length * COLUMN_HEIGHT }}
        >
          {orderedItems.map((col, i) => (
            <ColumnRow key={col.id} column={col} tableId={table.id} {...getItemProps(col.id, i)} />
          ))}
        </div>
        <div className="mt-1">
          <Button
            text="Добавить поле"
            leftSlot={<FiPlus size={12} />}
            onClick={() => addColumnToTable({ tableId: table.id, column: createBaseColumn() })}
            variant="ghost"
            size="sm"
          />
        </div>
      </div>
    </div>
  );
});
