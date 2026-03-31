import { type KeyboardEvent } from 'react';

type KeyHandlers = Partial<Record<KeyboardEvent<HTMLInputElement>['key'], () => void>>;

export const useInputKeyPressHandler = (handlers: KeyHandlers) =>
    (e: KeyboardEvent<HTMLInputElement>) => handlers[e.key]?.();
