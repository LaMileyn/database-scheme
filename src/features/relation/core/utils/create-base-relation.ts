import type { TRelation } from '../model/relation-models';

export const createBaseRelation = (
    sourceTableId: string,
    sourceColumnId: string,
    targetTableId: string,
    targetColumnId: string,
): TRelation => ({
    id: crypto.randomUUID(),
    sourceTableId,
    sourceColumnId,
    targetTableId,
    targetColumnId,
    relationType: 'one-to-many',
    label: null,
    edgeType: 'default',
    lineStyle: 'solid',
    color: null,
    markerStart: { type: 'one' },
    markerEnd: { type: 'zero-or-many' },
    waypoints: [],
    animated: false,
});
