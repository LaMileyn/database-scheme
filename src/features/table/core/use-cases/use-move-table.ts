import { useCallback } from 'react';
import { db } from '../../../../app/db/db';
import { useHandleError } from '../../../../shared/hooks/use-handle-error';
import { useTablesActions } from '../../store/tables-slice';

export const useMoveTable = () => {
    const { moveTableNode } = useTablesActions();
    const { handleError } = useHandleError();

    const moveTable = useCallback(
        ({ id, x, y }: { id: string; x: number; y: number }) => {
            moveTableNode({ id, x, y });
            db.tableNodes.update(id, { position: { x, y } }).catch(handleError);
        },
        [moveTableNode, handleError],
    );

    return { moveTable };
};
