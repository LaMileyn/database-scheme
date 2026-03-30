import { useRef } from 'react';
import { LuTable2, LuSquareDashed, LuStickyNote } from 'react-icons/lu';
import { IconButton } from '../../../../../shared/ui-kit/button/icon-button';
import { useViewportSelector } from '../../../store/canvas-slice';
import { screenToCanvas } from '../../../core/utils/viewport/screen-to-canvas';
import { useAddTable } from '../../../../../features/entity-table/core/use-cases/use-add-table';

interface CanvasActionsToolbarProps {
    diagramId: string;
}

export const CanvasActionsToolbar = ({ diagramId }: CanvasActionsToolbarProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const viewport = useViewportSelector();
    const { addTable } = useAddTable();

    const getCanvasCenter = () => {
        const rect = containerRef.current
            ?.closest('.canvas-root')
            ?.getBoundingClientRect();
        const screenX = rect ? rect.width / 2 : window.innerWidth / 2;
        const screenY = rect ? rect.height / 2 : window.innerHeight / 2;
        return screenToCanvas(screenX, screenY, viewport);
    };

    const handleAddTable = () => {
        const { x, y } = getCanvasCenter();
        addTable({ diagramId, x: x - 90, y: y - 40 });
    };

    return (
        <div
            ref={containerRef}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1 rounded-xl bg-sidebar-background border border-border shadow-lg px-1.5 py-2"
            onPointerDown={(e) => e.stopPropagation()}
        >
            <IconButton
                icon={<LuTable2 size={18} />}
                aria-label="Добавить таблицу"
                size="sm"
                variant="square"
                onClick={handleAddTable}
                title="Добавить таблицу"
            />
            <IconButton
                icon={<LuSquareDashed size={18} />}
                aria-label="Добавить область"
                size="sm"
                variant="square"
                disabled
                title="Добавить область (скоро)"
            />
            <IconButton
                icon={<LuStickyNote size={18} />}
                aria-label="Добавить заметку"
                size="sm"
                variant="square"
                disabled
                title="Добавить заметку (скоро)"
            />
        </div>
    );
};
