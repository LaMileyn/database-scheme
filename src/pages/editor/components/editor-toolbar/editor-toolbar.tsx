import { LuSquareDashed, LuStickyNote } from 'react-icons/lu';
import { IconButton } from '@/shared/ui-kit/button';
import { AddTableButton } from '@/features/table/presentation/components/add-table-button/add-table-button';

export const EditorToolbar = () => (
    <div
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1 rounded-xl bg-sidebar-background border border-border shadow-lg px-1.5 py-2"
        onPointerDown={(e) => e.stopPropagation()}
    >
        <AddTableButton />
        <IconButton
            icon={<LuSquareDashed size={18} />}
            aria-label="Добавить область"
            hint="Добавить область (скоро)"
            size="sm"
            variant="square"
            disabled
        />
        <IconButton
            icon={<LuStickyNote size={18} />}
            aria-label="Добавить заметку"
            hint="Добавить заметку (скоро)"
            size="sm"
            variant="square"
            disabled
        />
    </div>
);
