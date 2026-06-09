import { useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { bindActionCreators } from '@reduxjs/toolkit';
import { draftRelationSlice } from './slice';

export const useDraftRelationActions = () => {
    const dispatch = useDispatch();
    return useMemo(() => bindActionCreators(draftRelationSlice.actions, dispatch), [dispatch]);
};
