import { type ReactNode } from 'react';
import { useViewportSelector } from '../../../../../app/store/canvas-slice';
import { getCSSTransform } from '../../../core/utils/transform/transform.utils';

interface HtmlLayerProps {
    children?: ReactNode;
}

export const HtmlLayer = ({ children }: HtmlLayerProps) => {
    const viewport = useViewportSelector();

    return (
        <div
            className="absolute inset-0"
            style={{
                transform: getCSSTransform(viewport),
                transformOrigin: '0 0',
                zIndex: 10,
            }}
        >
            {children}
        </div>
    );
};
