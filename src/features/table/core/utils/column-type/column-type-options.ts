import type { TColumnConfig } from '../../model/column-models';

export const COLUMN_TYPE_OPTIONS: { value: string; label: string }[] = [
    { value: 'BIGINT', label: 'BIGINT' },
    { value: 'INTEGER', label: 'INTEGER' },
    { value: 'SMALLINT', label: 'SMALLINT' },
    { value: 'VARCHAR', label: 'VARCHAR' },
    { value: 'TEXT', label: 'TEXT' },
    { value: 'CHAR', label: 'CHAR' },
    { value: 'BOOLEAN', label: 'BOOLEAN' },
    { value: 'TIMESTAMP', label: 'TIMESTAMP' },
    { value: 'TIMESTAMPTZ', label: 'TIMESTAMPTZ' },
    { value: 'DATE', label: 'DATE' },
    { value: 'TIME', label: 'TIME' },
    { value: 'DECIMAL', label: 'DECIMAL' },
    { value: 'FLOAT', label: 'FLOAT' },
    { value: 'DOUBLE', label: 'DOUBLE' },
    { value: 'JSON', label: 'JSON' },
    { value: 'JSONB', label: 'JSONB' },
    { value: 'UUID', label: 'UUID' },
    { value: 'BLOB', label: 'BLOB' },
];

export const createConfigByType = (sqlType: string): TColumnConfig => {
    switch (sqlType) {
        case 'BIGINT':
        case 'INTEGER':
        case 'SMALLINT':
            return { kind: 'integer', type: sqlType, autoIncrement: false, unsigned: false };
        case 'VARCHAR':
            return { kind: 'text', type: 'VARCHAR', length: 255 };
        case 'CHAR':
            return { kind: 'text', type: 'CHAR', length: 1 };
        case 'BOOLEAN':
            return { kind: 'boolean', type: 'BOOLEAN' };
        case 'TIMESTAMP':
            return { kind: 'datetime', type: 'TIMESTAMP', precision: null, withTimezone: false };
        case 'TIMESTAMPTZ':
            return { kind: 'datetime', type: 'TIMESTAMPTZ', precision: null, withTimezone: true };
        case 'DATE':
            return { kind: 'datetime', type: 'DATE', precision: null, withTimezone: false };
        case 'TIME':
            return { kind: 'datetime', type: 'TIME', precision: null, withTimezone: false };
        case 'DECIMAL':
            return { kind: 'decimal', type: 'DECIMAL', precision: null, scale: null };
        case 'FLOAT':
            return { kind: 'decimal', type: 'FLOAT', precision: null, scale: null };
        case 'DOUBLE':
            return { kind: 'decimal', type: 'DOUBLE', precision: null, scale: null };
        case 'JSON':
            return { kind: 'json', type: 'JSON' };
        case 'JSONB':
            return { kind: 'json', type: 'JSONB' };
        case 'UUID':
            return { kind: 'uuid', type: 'UUID' };
        case 'BLOB':
            return { kind: 'blob', type: 'BLOB' };
        default:
            return { kind: 'text', type: 'TEXT', length: null };
    }
};
