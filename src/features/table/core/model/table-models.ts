import type { TPosition } from './common';
import type { TColumn } from './column-models';

export interface TTableNode {
    id: string;
    diagramId: string;
    name: string;
    comment: string | null;
    color: string | null; // hex, для визуальной группировки
    position: TPosition;
    zIndex: number;
    columns: TColumn[];
}
