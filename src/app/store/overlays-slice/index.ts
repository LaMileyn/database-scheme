export { overlaysSlice } from './slice';
export { EOverlayName, EOverlayStrategy } from './constants';
export { useOverlaysActions } from './actions';
export { useOverlayIsOpenSelector, useOverlayDataSelector } from './selectors';
export type {
  TOverlayData,
  TOverlayItem,
  TOverlaysSliceState,
  TSetOverlayDataPayload,
} from './types';
