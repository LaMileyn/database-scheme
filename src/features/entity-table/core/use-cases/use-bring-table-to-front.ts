import { useCallback } from 'react';
import { db } from '../../../../app/db/db';
import { useHandleError } from '../../../../shared/hooks/use-handle-error';
import { useTablesActions, useTablesSelector } from '../../store/tables-slice';

export const useBringTableToFront = () => {
    const { bringTableNodeToFront } = useTablesActions();
    const { tables } = useTablesSelector();
    const { handleError } = useHandleError();

    const bringTableToFront = useCallback(
        ({ id }: { id: string }) => {
            const maxZIndex = tables.length
                ? Math.max(...tables.map((t) => t.zIndex))
                : 0;
            bringTableNodeToFront({ id });
            db.tableNodes.update(id, { zIndex: maxZIndex + 1 }).catch(handleError);
        },
        [bringTableNodeToFront, tables, handleError],
    );

    return { bringTableToFront };
};
