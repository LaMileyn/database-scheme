import { useState, useCallback } from 'react';
import { db } from '../../../../app/db/db';
import { useHandleError } from '../../../../shared/hooks/use-handle-error';
import { useTablesActions, useTablesSelector } from '../../store/tables-slice';
import { removeColumn } from '../utils/column/remove-column';

export const useDeleteColumn = () => {
    const { removeColumn: removeColumnAction, addColumn } = useTablesActions();
    const { tables } = useTablesSelector();
    const { handleError } = useHandleError();
    const [isDeleting, setIsDeleting] = useState(false);

    const deleteColumn = useCallback(
        async ({ tableId, columnId }: { tableId: string; columnId: string }) => {
            const table = tables.find((t) => t.id === tableId);
            if (!table) return;

            const column = table.columns.find((c) => c.id === columnId);
            if (!column) return;

            const newColumns = removeColumn(table.columns, columnId);
            removeColumnAction({ tableId, columnId });
            setIsDeleting(true);
            try {
                await db.tableNodes.update(tableId, { columns: newColumns });
            } catch (error) {
                handleError(error);
                addColumn({ tableId, column });
            } finally {
                setIsDeleting(false);
            }
        },
        [removeColumnAction, addColumn, tables, handleError],
    );

    return { deleteColumn, isDeleting };
};
