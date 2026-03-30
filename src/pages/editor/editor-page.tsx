import { useParams } from 'react-router-dom';
import { EditorLayout } from '../../shared/layout/editor-layout';
import { Canvas } from '../../features/canvas';
import { TableNode } from '../../features/entity-table/presentation/components/table-node/table-node';
import { useGetTables } from '../../features/entity-table/core/use-cases/use-get-tables';

export const EditorPage = () => {
    const { diagramId = 'default' } = useParams<{ diagramId: string }>();
    const { data: tables } = useGetTables(diagramId);

    return (
        <EditorLayout>
            <Canvas diagramId={diagramId}>
                {tables.map((table) => (
                    <TableNode key={table.id} table={table} />
                ))}
            </Canvas>
        </EditorLayout>
    );
};
