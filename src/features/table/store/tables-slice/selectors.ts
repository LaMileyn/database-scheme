import { useSelector } from 'react-redux';
import type { RootState } from '../../../../app/store';
import { TABLES_SLICE_NAME } from './constants';

const selectTables = (state: RootState) => state[TABLES_SLICE_NAME];

export const useTablesSelector = () =>
    useSelector((state: RootState) => selectTables(state).tables);

export const useTablesStatusSelector = () =>
    useSelector((state: RootState) => selectTables(state).status);

export const useTablesDiagramIdSelector = () =>
    useSelector((state: RootState) => selectTables(state).diagramId);

export const useDragOffsetsSelector = () =>
    useSelector((state: RootState) => selectTables(state).dragOffsetByTableId);
