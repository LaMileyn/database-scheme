import { useEffect } from 'react';
import { db } from '../../../../app/db/db';
import { useHandleError } from '../../../../shared/hooks/use-handle-error';
import { useTablesActions, useTablesSelector, useTablesStatusSelector, useTablesDiagramIdSelector } from '../../store/tables-slice';

export const useGetTables = (diagramId: string) => {
    const { setTables, setTablesStatus } = useTablesActions();
    const tables = useTablesSelector();
    const status = useTablesStatusSelector();
    const loadedDiagramId = useTablesDiagramIdSelector();
    const { handleError } = useHandleError();

    useEffect(() => {
        if (loadedDiagramId === diagramId && (status === 'loaded' || status === 'loading')) return;
        setTablesStatus({ diagramId, status: 'loading' });
        db.tableNodes
            .where('diagramId')
            .equals(diagramId)
            .toArray()
            .then((data) => setTables({ tables: data, diagramId }))
            .catch((err) => {
                handleError(err);
                setTablesStatus({ diagramId, status: 'error' });
            });
    }, [diagramId, loadedDiagramId, status, setTables, setTablesStatus, handleError]);

    return { data: tables, isLoading: status === 'loading' };
};
