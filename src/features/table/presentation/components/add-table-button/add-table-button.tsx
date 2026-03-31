import { LuTable2 } from 'react-icons/lu';
import { IconButton } from '@/shared/ui-kit/button';
import { useDiagramId } from '@/shared/hooks/use-diagram-id';
import { useViewportSelector } from '@/features/canvas/store/canvas-slice';
import { screenToCanvas } from '@/shared/utils/viewport/screen-to-canvas';
import { useAddTable } from '@/features/table/core/use-cases/use-add-table';

const getCanvasCenter = () => {
    const rect = document.querySelector('.canvas-root')?.getBoundingClientRect();
    return {
        screenX: rect ? rect.width / 2 : window.innerWidth / 2,
        screenY: rect ? rect.height / 2 : window.innerHeight / 2,
    };
};

export const AddTableButton = () => {
    const diagramId = useDiagramId();
    const viewport = useViewportSelector();
    const { addTable } = useAddTable();

    const handleClick = () => {
        const { screenX, screenY } = getCanvasCenter();
        const { x, y } = screenToCanvas(screenX, screenY, viewport);
        addTable({ diagramId, x: x - 90, y: y - 40 });
    };

    return (
        <IconButton
            icon={<LuTable2 size={18} />}
            aria-label="Добавить таблицу"
            hint="Добавить таблицу"
            size="sm"
            variant="square"
            onClick={handleClick}
        />
    );
};
