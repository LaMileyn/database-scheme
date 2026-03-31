import type { TColumn } from '../../model/column-models';

export const createBaseColumn = (): TColumn => ({
    id: crypto.randomUUID(),
    name: 'field',
    nullable: true,
    isPrimaryKey: false,
    isForeignKey: false,
    isUnique: false,
    defaultValue: null,
    comment: null,
    config: {
        kind: 'text',
        type: 'TEXT',
        length: null,
    },
});
