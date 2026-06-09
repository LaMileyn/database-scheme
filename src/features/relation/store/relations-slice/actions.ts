import { useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { bindActionCreators } from '@reduxjs/toolkit';
import { relationsSlice } from './slice';

export const useRelationsActions = () => {
    const dispatch = useDispatch();
    return useMemo(() => bindActionCreators(relationsSlice.actions, dispatch), [dispatch]);
};
