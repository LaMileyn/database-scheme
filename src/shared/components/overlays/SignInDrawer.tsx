import { EOverlayName, useOverlayIsOpenSelector } from '../../../app/store/overlays-slice';
import { useOverlays } from '../../hooks/use-overlays';
import { Overlay } from '../../ui-kit/Overlay';
import { Button } from '../../ui-kit/Button';

export const SignInDrawer = () => {
  const isOpen = useOverlayIsOpenSelector(EOverlayName.SignIn);
  const { close } = useOverlays();

  return (
    <Overlay
      isOpen={isOpen}
      onClose={close}
      position="right"
      enterAnimation="slide"
      exitAnimation="slide"
    >
      <Overlay.Header>
        <Overlay.Title text="Войти в аккаунт" />
        <Overlay.Description>
          Войдите чтобы сохранять диаграммы и работать совместно
        </Overlay.Description>
        <Overlay.CloseIcon onClose={close} />
      </Overlay.Header>
      <Overlay.Content>
        <div className="flex flex-col gap-4 py-4 text-muted-foreground text-sm">
          <p>🚧 Авторизация будет добавлена позже.</p>
          <p>Здесь будет форма входа / регистрации.</p>
        </div>
      </Overlay.Content>

      <Overlay.Actions>
        <Button text="Войти" />
        <Button text="Отмена" variant="secondary" onClick={close} />
      </Overlay.Actions>
    </Overlay>
  );
};
