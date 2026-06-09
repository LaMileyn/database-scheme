import type { TPosition } from '../../../table/core/model/common';

export type TRelationType = 'one-to-one' | 'one-to-many' | 'many-to-one' | 'many-to-many';
export type TRelationLineStyle = 'solid' | 'dashed';
export type TRelationEdgeType = 'default' | 'straight' | 'step' | 'smoothstep';
export type TRelationMarkerType =
    | 'none'
    | 'arrow'
    | 'one'
    | 'zero-or-one'
    | 'many'
    | 'one-or-many'
    | 'zero-or-many';

export interface TRelationMarker {
    type: TRelationMarkerType;
    color?: string;
}

export interface TRelation {
    id: string;
    sourceTableId: string;
    sourceColumnId: string;
    targetTableId: string;
    targetColumnId: string;
    relationType: TRelationType;
    label: string | null;
    edgeType: TRelationEdgeType;
    lineStyle: TRelationLineStyle;
    color: string | null;
    markerStart: TRelationMarker;
    markerEnd: TRelationMarker;
    waypoints: TPosition[];
    animated: boolean;
}

export const DEFAULT_MARKERS_BY_TYPE: Record<
    TRelationType,
    { start: TRelationMarkerType; end: TRelationMarkerType }
> = {
    'one-to-one': { start: 'one', end: 'one' },
    'one-to-many': { start: 'one', end: 'zero-or-many' },
    'many-to-one': { start: 'zero-or-many', end: 'one' },
    'many-to-many': { start: 'zero-or-many', end: 'zero-or-many' },
};
