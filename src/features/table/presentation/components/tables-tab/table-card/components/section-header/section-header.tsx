import { FiChevronDown, FiChevronRight } from 'react-icons/fi';

interface SectionHeaderProps {
  title: string;
  icon: React.ReactNode;
  isExpanded: boolean;
  onToggle: () => void;
}
export const SectionHeader = ({ title, icon, isExpanded, onToggle }: SectionHeaderProps) => {
  return (
    <button
      className="flex w-full items-center gap-1.5 px-2 py-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors select-none"
      onClick={onToggle}
    >
      <span className="shrink-0">{icon}</span>
      <span className="flex-1 text-left">{title}</span>
      {isExpanded ? (
        <FiChevronDown size={18} className="shrink-0" />
      ) : (
        <FiChevronRight size={18} className="shrink-0" />
      )}
    </button>
  );
};
