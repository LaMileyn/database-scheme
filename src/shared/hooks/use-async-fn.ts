import { useState, useCallback, useRef } from 'react';
import { useHandleError } from './use-handle-error';

export const useAsyncFn = <TArgs extends unknown[], TResult>(
    fn: (...args: TArgs) => Promise<TResult>,
) => {
    const { handleError } = useHandleError();
    const [isLoading, setIsLoading] = useState(false);
    const fnRef = useRef(fn);
    fnRef.current = fn;

    const execute = useCallback(
        async (...args: TArgs): Promise<TResult | undefined> => {
            setIsLoading(true);
            try {
                return await fnRef.current(...args);
            } catch (err) {
                handleError(err);
                return undefined;
            } finally {
                setIsLoading(false);
            }
        },
        [handleError],
    );

    return { execute, isLoading };
};
