import { useSelector } from 'react-redux';
import type { RootState } from '../../../../app/store';
import { TABLES_SLICE_NAME } from './constants';

const selectTables = (state: RootState) => state[TABLES_SLICE_NAME];

export const useTablesSelector = () => useSelector(selectTables);
