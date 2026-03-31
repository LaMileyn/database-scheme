import { FiList, FiCheckSquare, FiMessageSquare } from 'react-icons/fi';
import { useExpandedState } from '@/shared/hooks/use-expanded-state';
import type { TTableNode } from '@/features/table/core/model/table-models';
import { TableFieldsSection } from './components/table-fields-section/table-fields-section';
import { SectionHeader } from './components/section-header/section-header';

interface TableCardExpandedProps {
  table: TTableNode;
}

export const TableCardExpanded = ({ table }: TableCardExpandedProps) => {
  const {
    isExpanded: indexesExpanded,
    toggle: toggleIndexes,
    contentRef: indexesRef,
  } = useExpandedState();
  const {
    isExpanded: checksExpanded,
    toggle: toggleChecks,
    contentRef: checksRef,
  } = useExpandedState();
  const {
    isExpanded: commentsExpanded,
    toggle: toggleComments,
    contentRef: commentsRef,
  } = useExpandedState();

  return (
    <div className="pb-1">
      <TableFieldsSection table={table} />

      <SectionHeader
        title="Индексы"
        icon={<FiList size={12} />}
        isExpanded={indexesExpanded}
        onToggle={toggleIndexes}
      />
      <div ref={indexesRef} />

      <SectionHeader
        title="Проверочные ограничения"
        icon={<FiCheckSquare size={12} />}
        isExpanded={checksExpanded}
        onToggle={toggleChecks}
      />
      <div ref={checksRef} />

      <SectionHeader
        title="Комментарии"
        icon={<FiMessageSquare size={12} />}
        isExpanded={commentsExpanded}
        onToggle={toggleComments}
      />
      <div ref={commentsRef} />
    </div>
  );
};
