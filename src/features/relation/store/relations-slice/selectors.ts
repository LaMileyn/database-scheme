import { useSelector } from 'react-redux';
import type { RootState } from '../../../../app/store/index';

const selectRelations = (state: RootState) => state.relations;

export const useRelationsSelector = () =>
    useSelector((state: RootState) => selectRelations(state).relations);
