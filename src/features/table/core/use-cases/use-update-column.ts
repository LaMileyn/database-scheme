import { useCallback } from 'react';
import { db } from '../../../../app/db/db';
import { useHandleError } from '../../../../shared/hooks/use-handle-error';
import { useTablesActions, useTablesSelector } from '../../store/tables-slice';
import { updateColumn } from '../utils/column/update-column';
import type { TColumn } from '../model/column-models';

export const useUpdateColumn = () => {
    const { updateColumn: updateColumnAction } = useTablesActions();
    const { tables } = useTablesSelector();
    const { handleError } = useHandleError();

    const updateTableColumn = useCallback(
        async ({ tableId, column }: { tableId: string; column: TColumn }) => {
            const table = tables.find((t) => t.id === tableId);
            if (!table) return;

            const newColumns = updateColumn(table.columns, column);
            updateColumnAction({ tableId, column });
            try {
                await db.tableNodes.update(tableId, { columns: newColumns });
            } catch (error) {
                handleError(error);
            }
        },
        [updateColumnAction, tables, handleError],
    );

    return { updateTableColumn };
};
