import type { TColumn } from '../../model/column-models';

export const removeColumn = (columns: TColumn[], columnId: string): TColumn[] =>
    columns.filter((c) => c.id !== columnId);
