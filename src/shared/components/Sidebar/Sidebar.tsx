import {
  FiCode,
  FiClock,
  FiFolder,
  FiGrid,
  FiLink2,
  FiFileText,
  FiLayout,
  FiPlus,
  FiUser,
  FiZap,
} from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import { Button } from '../../ui-kit/Button/Button';
import { IconButton } from '../../ui-kit/Button/IconButton';
import { useTabs } from '../../hooks/use-tabs';
import { cn } from '../../utils/cn';
import { ESidebarTab } from './constants';
import { SidebarTabContent } from './SidebarTabContent';

export const Sidebar = () => {
  const { t } = useTranslation();
  const { activeTab, toggleTab, isActive } = useTabs<ESidebarTab>(ESidebarTab.Tables);

  const TABS = [
    { tab: ESidebarTab.DBML, icon: <FiCode size={18} />, label: t('sidebar.tabs.dbml') },
    { tab: ESidebarTab.Agent, icon: <FiZap size={18} />, label: t('sidebar.tabs.agent') },
    { tab: ESidebarTab.Tables, icon: <FiGrid size={18} />, label: t('sidebar.tabs.tables') },
    {
      tab: ESidebarTab.Relations,
      icon: <FiLink2 size={18} />,
      label: t('sidebar.tabs.relations'),
    },
    {
      tab: ESidebarTab.CustomTypes,
      icon: <FiFileText size={18} />,
      label: t('sidebar.tabs.customTypes'),
    },
    {
      tab: ESidebarTab.Visual,
      icon: <FiLayout size={18} />,
      label: t('sidebar.tabs.visual'),
    },
  ];

  const handleNew = () => {
    // TODO: open new diagram
  };

  const handleOpen = () => {
    // TODO: open diagram picker
  };

  return (
    <div className="flex h-full">
      <aside className="flex h-full w-16 flex-col items-center border-r border-border bg-background px-2 py-2">
        <div className="flex w-full flex-col items-center gap-1">
          <Button
            direction="vertical"
            variant="ghost"
            size="sm"
            leftSlot={<FiPlus size={18} />}
            text={t('sidebar.actions.new')}
            className="w-full py-2 text-[10px]"
            onClick={handleNew}
          />
          <Button
            direction="vertical"
            variant="ghost"
            size="sm"
            leftSlot={<FiFolder size={18} />}
            text={t('sidebar.actions.open')}
            className="w-full py-2 text-[10px]"
            onClick={handleOpen}
          />
        </div>

        <div className="my-2 w-full border-t border-border" />
        <div className="flex w-full flex-1 flex-col items-center gap-1">
          {TABS.map(({ tab, icon, label }) => (
            <Button
              key={tab}
              direction="vertical"
              variant="ghost"
              size="sm"
              leftSlot={icon}
              text={label}
              className={`w-full py-2 text-[10px]${isActive(tab) ? ' bg-accent text-pink-600' : ''}`}
              onClick={() => toggleTab(tab)}
            />
          ))}
        </div>
        <div className="flex w-full flex-col items-center gap-1">
          <Button
            direction="vertical"
            variant="ghost"
            size="sm"
            leftSlot={<FiClock size={18} />}
            text={t('sidebar.versions')}
            className="w-full py-2 text-[10px]"
          />
          <IconButton
            icon={<FiUser size={18} />}
            aria-label={t('sidebar.profile')}
            variant="square"
            size="md"
          />
        </div>
      </aside>
      <SidebarTabContent activeTab={activeTab} />
    </div>
  );
};
