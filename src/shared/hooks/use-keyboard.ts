import { useEffect } from 'react';

type KeyboardHandler = (e: KeyboardEvent) => void;

type UseKeyboardOptions = {
    enabled?: boolean;
};

export const useKeyboard = (
    handlers: Partial<Record<KeyboardEvent['key'], KeyboardHandler>>,
    { enabled = true }: UseKeyboardOptions = {},
) => {
    useEffect(() => {
        if (!enabled) return;

        const onKeyDown = (e: KeyboardEvent) => {
            handlers[e.key]?.(e);
        };

        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [enabled, handlers]);
};
