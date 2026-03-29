import { useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { bindActionCreators } from '@reduxjs/toolkit';
import { canvasSlice } from './slice';

export const useCanvasActions = () => {
    const dispatch = useDispatch();
    return useMemo(
        () => bindActionCreators(canvasSlice.actions, dispatch),
        [dispatch],
    );
};
