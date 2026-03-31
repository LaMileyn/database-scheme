import { EditorLayout } from '../../shared/layout/editor-layout';
import { Canvas } from '../../features/canvas';
import { TableNodesLayer } from '../../features/table/presentation/components/table-nodes-layer/table-nodes-layer';
import { EditorToolbar } from './components/editor-toolbar/editor-toolbar';

export const EditorPage = () => (
    <EditorLayout>
        <div className="relative h-full">
            <Canvas>
                <TableNodesLayer />
            </Canvas>
            <EditorToolbar />
        </div>
    </EditorLayout>
);
