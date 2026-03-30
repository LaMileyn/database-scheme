import { useCallback } from 'react';
import { toast } from 'react-toastify';

export const useHandleError = () => {
    const handleError = useCallback((error: unknown) => {
        const message = error instanceof Error ? error.message : 'Что-то пошло не так';
        toast.error(message);
        console.error(error);
    }, []);

    return { handleError };
};
