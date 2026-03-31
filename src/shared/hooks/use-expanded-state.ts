import { useCallback, useEffect, useRef, useState } from 'react';

const TRANSITION_DURATION = 200;

export const useExpandedState = (initialExpanded = false) => {
    const contentRef = useRef<HTMLDivElement>(null);
    const [isExpanded, setIsExpanded] = useState(initialExpanded);
    const scrollHeightRef = useRef(0);

    useEffect(() => {
        const el = contentRef.current;
        if (!el) return;
        el.style.overflow = 'hidden';
        if (initialExpanded) {
            scrollHeightRef.current = el.scrollHeight;
            el.style.maxHeight = `${scrollHeightRef.current}px`;
        } else {
            el.style.maxHeight = '0px';
        }
    }, [initialExpanded]);

    const toggle = useCallback(() => {
        const el = contentRef.current;
        if (!el) return;

        el.style.transition = `max-height ${TRANSITION_DURATION}ms ease`;
        el.style.overflow = 'hidden';

        if (!isExpanded) {
            scrollHeightRef.current = el.scrollHeight;
            el.style.maxHeight = `${scrollHeightRef.current}px`;
            el.addEventListener(
                'transitionend',
                () => {
                    el.style.maxHeight = 'none';
                    el.style.overflow = 'visible';
                },
                { once: true },
            );
        } else {
            scrollHeightRef.current = el.scrollHeight;
            el.style.maxHeight = `${scrollHeightRef.current}px`;
            requestAnimationFrame(() => {
                el.style.maxHeight = '0px';
            });
        }

        setIsExpanded((prev) => !prev);
    }, [isExpanded]);

    return { isExpanded, toggle, contentRef };
};
