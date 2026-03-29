import { useCallback } from 'react';
import {
  EOverlayName,
  EOverlayStrategy,
  type TOverlayData,
  type TSetOverlayDataPayload,
  useOverlaysActions,
} from '../../app/store/overlays-slice';

type TOverlayDataProp<TName extends EOverlayName> = TOverlayData[TName] extends undefined
  ? { data?: undefined }
  : { data: TOverlayData[TName] };

type TOpenOverlayParams<TName extends EOverlayName> = {
  name: TName;
  strategy?: EOverlayStrategy;
} & TOverlayDataProp<TName>;

export const useOverlays = () => {
  const { openOverlay, closeOverlay, closeAllOverlays, setOverlayData } = useOverlaysActions();

  const open = useCallback(
    <TName extends EOverlayName>({
      name,
      data,
      strategy = EOverlayStrategy.Replace,
    }: TOpenOverlayParams<TName>) => {
      setOverlayData({ name, data } as TSetOverlayDataPayload);
      openOverlay({ overlayName: name, strategy });
    },
    [setOverlayData, openOverlay],
  );

  const close = useCallback(() => closeOverlay(), [closeOverlay]);
  const closeAll = useCallback(() => closeAllOverlays(), [closeAllOverlays]);

  return { open, close, closeAll };
};
