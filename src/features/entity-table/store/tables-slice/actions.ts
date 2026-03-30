import { useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { bindActionCreators } from '@reduxjs/toolkit';
import { tablesSlice } from './slice';

export const useTablesActions = () => {
    const dispatch = useDispatch();
    return useMemo(
        () => bindActionCreators(tablesSlice.actions, dispatch),
        [dispatch],
    );
};
