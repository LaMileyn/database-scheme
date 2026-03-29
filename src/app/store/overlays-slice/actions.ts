import { useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { bindActionCreators } from '@reduxjs/toolkit';
import { overlaysSlice } from './slice';

export const {
    openOverlay,
    closeOverlay,
    closeAllOverlays,
    setOverlayData,
} = overlaysSlice.actions;

export const useOverlaysActions = () => {
    const dispatch = useDispatch();

    return useMemo(
        () =>
            bindActionCreators(overlaysSlice.actions, dispatch),
        [dispatch],
    );
};
