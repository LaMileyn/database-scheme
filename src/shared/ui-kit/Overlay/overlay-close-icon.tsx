import { MdClose } from 'react-icons/md';
import { cn } from '../../utils/cn';

interface OverlayCloseIconProps {
    onClose: () => void;
    className?: string;
}

export const OverlayCloseIcon = ({ onClose, className }: OverlayCloseIconProps) => (
    <button
        onClick={onClose}
        aria-label="Закрыть"
        className={cn(
            'absolute top-4 right-4 p-1 rounded-md',
            'text-muted-foreground hover:text-foreground',
            'hover:bg-accent transition-colors',
            className,
        )}
    >
        <MdClose size={18} />
    </button>
);
