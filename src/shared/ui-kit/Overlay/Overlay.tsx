import { type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { backdropVariants, getPanelVariants } from './overlay.animations';
import { useKeyboard } from '../../hooks/use-keyboard';
import { useFocusTrap } from '../../hooks/use-focus-trap';
import { useOutsideClick } from '../../hooks/use-outside-click';
import { OverlayHeader } from './overlay-header';
import { OverlayTitle } from './overlay-title';
import { OverlayDescription } from './overlay-description';
import { OverlayCloseIcon } from './overlay-close-icon';
import { OverlayContent } from './overlay-content';
import { OverlayActions } from './overlay-actions';

export type OverlayPosition = 'center' | 'right' | 'left' | 'bottom';
export type OverlayAnimation = 'fade' | 'slide' | 'scale';

interface OverlayProps {
  isOpen: boolean;
  onClose: () => void;
  position?: OverlayPosition;
  enterAnimation?: OverlayAnimation;
  exitAnimation?: OverlayAnimation;
  children: ReactNode;
  className?: string;
}

const positionClasses: Record<OverlayPosition, { wrapper: string; panel: string }> = {
  center: {
    wrapper: 'items-center justify-center p-4',
    panel: 'w-full max-w-lg max-h-[90vh] rounded-xl',
  },
  right: {
    wrapper: 'items-stretch justify-end',
    panel: 'h-full w-full max-w-md rounded-l-xl',
  },
  left: {
    wrapper: 'items-stretch justify-start',
    panel: 'h-full w-full max-w-md rounded-r-xl',
  },
  bottom: {
    wrapper: 'items-end justify-center',
    panel: 'w-full max-h-[80vh] rounded-t-xl',
  },
};

export const OverlayBase = ({
  isOpen,
  onClose,
  position = 'center',
  enterAnimation = 'fade',
  exitAnimation = 'fade',
  children,
  className,
}: OverlayProps) => {
  const { wrapper, panel } = positionClasses[position];
  const panelVariants = getPanelVariants(position, enterAnimation, exitAnimation);

  useKeyboard({ Escape: onClose }, { enabled: isOpen });
  const panelRef = useFocusTrap<HTMLDivElement>({ enabled: isOpen });
  useOutsideClick(panelRef, onClose, { enabled: isOpen });

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          <motion.div
            className="absolute inset-0 bg-black/50"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />

          <div className={cn('relative flex w-full', wrapper)}>
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal
              className={cn(
                'relative flex flex-col bg-background shadow-xl overflow-hidden',
                panel,
                className,
              )}
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              {children}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export const Overlay = Object.assign(OverlayBase, {
  Header: OverlayHeader,
  Title: OverlayTitle,
  Description: OverlayDescription,
  CloseIcon: OverlayCloseIcon,
  Content: OverlayContent,
  Actions: OverlayActions,
});
