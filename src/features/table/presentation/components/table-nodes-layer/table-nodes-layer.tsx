import { useGetTables } from '@/features/table/core/use-cases/use-get-tables';
import { useDiagramId } from '@/shared/hooks/use-diagram-id';
import { TableNode } from '../table-node/table-node';

export const TableNodesLayer = () => {
    const diagramId = useDiagramId();
    const { data: tables } = useGetTables(diagramId);

    return tables.map((table) => <TableNode key={table.id} table={table} />);
};
