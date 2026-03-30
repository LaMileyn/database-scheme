import { useSelector } from 'react-redux';
import type { RootState } from '../../../../app/store/index';
import { CANVAS_SLICE_NAME } from './constants';
import type { TViewport } from '../../core/model/canvas-models';

const selectCanvas = (state: RootState) => state[CANVAS_SLICE_NAME];

export const useViewportSelector = (): TViewport =>
    useSelector((state: RootState) => ({
        scale: selectCanvas(state).scale,
        translateX: selectCanvas(state).translateX,
        translateY: selectCanvas(state).translateY,
    }));
