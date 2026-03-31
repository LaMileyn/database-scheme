import { useState, useCallback } from 'react';
import { db } from '../../../../app/db/db';
import { useHandleError } from '../../../../shared/hooks/use-handle-error';
import { useTablesActions, useTablesSelector } from '../../store/tables-slice';
import { addColumn } from '../utils/column/add-column';
import type { TColumn } from '../model/column-models';

export const useAddColumn = () => {
    const { addColumn: addColumnAction, removeColumn } = useTablesActions();
    const { tables } = useTablesSelector();
    const { handleError } = useHandleError();
    const [isAdding, setIsAdding] = useState(false);

    const addColumnToTable = useCallback(
        async ({ tableId, column }: { tableId: string; column: TColumn }) => {
            const table = tables.find((t) => t.id === tableId);
            if (!table) return;

            const newColumns = addColumn(table.columns, column);
            addColumnAction({ tableId, column });
            setIsAdding(true);
            try {
                await db.tableNodes.update(tableId, { columns: newColumns });
            } catch (error) {
                handleError(error);
                removeColumn({ tableId, columnId: column.id });
            } finally {
                setIsAdding(false);
            }
        },
        [addColumnAction, removeColumn, tables, handleError],
    );

    return { addColumnToTable, isAdding };
};
