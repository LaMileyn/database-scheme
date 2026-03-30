import { useState, useCallback } from 'react';
import { db } from '../../../../app/db/db';
import { useHandleError } from '../../../../shared/hooks/use-handle-error';
import { useTablesActions, useTablesSelector } from '../../store/tables-slice';
import { createBaseTableNode } from '../utils/create-table/create-base-table-node';

export const useAddTable = () => {
    const { addTableNode, removeTableNode } = useTablesActions();
    const { tables } = useTablesSelector();
    const { handleError } = useHandleError();
    const [isAdding, setIsAdding] = useState(false);

    const addTable = useCallback(
        async ({ diagramId, x, y }: { diagramId: string; x: number; y: number }) => {
            const maxZIndex = tables.length
                ? Math.max(...tables.map((t) => t.zIndex))
                : 0;
            const newTable = createBaseTableNode({
                diagramId,
                name: `table_${tables.length + 1}`,
                position: { x, y },
                zIndex: maxZIndex + 1,
            });
            addTableNode(newTable);
            setIsAdding(true);
            try {
                await db.tableNodes.add(newTable);
            } catch (error) {
                handleError(error);
                removeTableNode(newTable.id);
            } finally {
                setIsAdding(false);
            }
        },
        [addTableNode, removeTableNode, tables, handleError],
    );

    return { addTable, isAdding };
};
