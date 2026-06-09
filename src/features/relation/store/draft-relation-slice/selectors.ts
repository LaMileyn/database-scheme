import { useSelector } from 'react-redux';
import type { RootState } from '../../../../app/store';

export const useDraftRelationSelector = () =>
    useSelector((state: RootState) => state.draftRelation.active);

export const useIsHoveredTarget = (tableId: string) =>
    useSelector((state: RootState) => state.draftRelation.active?.hoveredTargetTableId === tableId);
