import { useSelector } from 'react-redux';
import { type RootState } from '../index';
import { type EOverlayName } from './constants';
import { type TOverlayData } from './types';

const selectOverlaysSlice = (state: RootState) => state.overlays;

export const useOverlayIsOpenSelector = (name: EOverlayName): boolean =>
  useSelector(
    (state: RootState) =>
      selectOverlaysSlice(state).stack.find((item) => item.name === (name as unknown as string))?.isVisible ??
      false,
  );

export const useOverlayDataSelector = <TName extends keyof TOverlayData>(
  name: TName,
): TOverlayData[TName] =>
  useSelector((state: RootState) => selectOverlaysSlice(state).data[name] as TOverlayData[TName]);
