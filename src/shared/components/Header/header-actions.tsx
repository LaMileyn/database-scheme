import { LuLink, LuUser } from 'react-icons/lu';
import { Button, IconButton } from '../../ui-kit/button';
import { useTranslation } from 'react-i18next';
import { useOverlays } from '../../hooks/use-overlays';
import { EOverlayName } from '../../../app/store/overlays-slice';

export const HeaderActions = () => {
    const { t } = useTranslation();
    const { open } = useOverlays();

    return (
        <div className="flex items-center gap-1 px-3">
            <IconButton
                icon={<LuLink size={16} />}
                aria-label={t('header.actions.copyLink')}
                variant="square"
                size="md"
            />
            <IconButton
                icon={<LuUser size={16} />}
                aria-label={t('header.actions.profile')}
                variant="square"
                size="md"
            />
            <div className="ml-1">
                <Button
                    text={t('header.actions.signIn')}
                    size="sm"
                    onClick={() => open({ name: EOverlayName.SignIn })}
                />
            </div>
        </div>
    );
};
