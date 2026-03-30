import Dexie, { type EntityTable } from 'dexie';
import type { TTableNode } from '../../features/entity-table/core/model/table-models';

export const db = new Dexie('erd-studio') as Dexie & {
    tableNodes: EntityTable<TTableNode, 'id'>;
};

db.version(1).stores({
    // id — primary key, diagramId — индекс для быстрой фильтрации по диаграмме
    tableNodes: 'id, diagramId',
});
