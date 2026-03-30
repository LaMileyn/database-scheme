import { TbCirclesFilled } from 'react-icons/tb';

export const HeaderLogo = () => (
    <div className="flex items-center gap-2 px-3">
        <TbCirclesFilled className="text-primary" size={22} />
        <span className="text-sm font-bold tracking-tight">ERD Studio</span>
    </div>
);
