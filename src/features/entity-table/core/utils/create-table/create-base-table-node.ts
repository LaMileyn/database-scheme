import type { TTableNode } from '../../model/table-models';
import type { TPosition } from '../../model/common';

export const createBaseTableNode = ({
    diagramId,
    name,
    position,
    zIndex,
}: {
    diagramId: string;
    name: string;
    position: TPosition;
    zIndex: number;
}): TTableNode => ({
    id: crypto.randomUUID(),
    diagramId,
    name,
    comment: null,
    color: null,
    position,
    zIndex,
    columns: [
        {
            id: crypto.randomUUID(),
            name: 'id',
            nullable: false,
            isPrimaryKey: true,
            isForeignKey: false,
            isUnique: true,
            defaultValue: null,
            comment: null,
            config: {
                kind: 'integer',
                type: 'BIGINT',
                autoIncrement: true,
                unsigned: false,
            },
        },
    ],
});
