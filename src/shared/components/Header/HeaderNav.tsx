import { useTranslation } from 'react-i18next';
import { Button } from '../../ui-kit/Button';

const NAV_KEYS = ['header.nav.actions', 'header.nav.edit', 'header.nav.view', 'header.nav.help'] as const;

export const HeaderNav = () => {
    const { t } = useTranslation();

    return (
        <nav className="flex items-center">
            {NAV_KEYS.map((key) => (
                <Button key={key} text={t(key)} variant="ghost" size="sm" />
            ))}
        </nav>
    );
};
