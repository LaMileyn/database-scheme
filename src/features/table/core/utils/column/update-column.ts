import type { TColumn } from '../../model/column-models';

export const updateColumn = (columns: TColumn[], column: TColumn): TColumn[] =>
    columns.map((c) => (c.id === column.id ? column : c));
