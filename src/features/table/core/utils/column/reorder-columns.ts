import type { TColumn } from '../../model/column-models';

export const reorderColumns = (
    columns: TColumn[],
    fromIndex: number,
    toIndex: number,
): TColumn[] => {
    const result = [...columns];
    const [col] = result.splice(fromIndex, 1);
    result.splice(toIndex, 0, col);
    return result;
};
