import type { TColumn } from '../../model/column-models';

export const addColumn = (columns: TColumn[], column: TColumn): TColumn[] => [
    ...columns,
    column,
];
