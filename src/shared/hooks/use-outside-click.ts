import { useEffect, type RefObject } from 'react';

export const useOutsideClick = <T extends HTMLElement = HTMLElement>(
    ref: RefObject<T | null>,
    handler: () => void,
    { enabled = true }: { enabled?: boolean } = {},
) => {
    useEffect(() => {
        if (!enabled) return;

        const onPointerDown = (e: PointerEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                handler();
            }
        };

        document.addEventListener('pointerdown', onPointerDown);
        return () => document.removeEventListener('pointerdown', onPointerDown);
    }, [ref, handler, enabled]);
};
