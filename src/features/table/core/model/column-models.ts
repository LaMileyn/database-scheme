// ─── SQL types per kind ──────────────────────────────────────────────────────

type TIntegerColumnSqlType = 'INTEGER' | 'BIGINT' | 'SMALLINT';
type TTextColumnSqlType = 'VARCHAR' | 'TEXT' | 'CHAR';
type TBooleanColumnSqlType = 'BOOLEAN';
type TDatetimeColumnSqlType = 'DATE' | 'TIMESTAMP' | 'TIMESTAMPTZ' | 'TIME';
type TDecimalColumnSqlType = 'DECIMAL' | 'FLOAT' | 'DOUBLE';
type TJsonColumnSqlType = 'JSON' | 'JSONB';
type TUuidColumnSqlType = 'UUID';
type TBlobColumnSqlType = 'BLOB';

// ─── Kind-specific config (discriminated union) ───────────────────────────────
// Narrowing по config.kind — UI показывает только релевантные поля

type TIntegerColumnConfig = {
    kind: 'integer';
    type: TIntegerColumnSqlType;
    autoIncrement: boolean;
    unsigned: boolean;
};

type TTextColumnConfig = {
    kind: 'text';
    type: TTextColumnSqlType;
    length: number | null; // null для TEXT (неограниченный)
};

type TBooleanColumnConfig = {
    kind: 'boolean';
    type: TBooleanColumnSqlType;
};

type TDatetimeColumnConfig = {
    kind: 'datetime';
    type: TDatetimeColumnSqlType;
    precision: number | null;
    withTimezone: boolean;
};

type TDecimalColumnConfig = {
    kind: 'decimal';
    type: TDecimalColumnSqlType;
    precision: number | null;
    scale: number | null;
};

type TJsonColumnConfig = {
    kind: 'json';
    type: TJsonColumnSqlType;
};

type TUuidColumnConfig = {
    kind: 'uuid';
    type: TUuidColumnSqlType;
};

type TBlobColumnConfig = {
    kind: 'blob';
    type: TBlobColumnSqlType;
};

export type TColumnConfig =
    | TIntegerColumnConfig
    | TTextColumnConfig
    | TBooleanColumnConfig
    | TDatetimeColumnConfig
    | TDecimalColumnConfig
    | TJsonColumnConfig
    | TUuidColumnConfig
    | TBlobColumnConfig;

export type TColumnKind = TColumnConfig['kind'];

// ─── Полная модель колонки ────────────────────────────────────────────────────

export interface TColumn {
    id: string;
    name: string;
    nullable: boolean;
    isPrimaryKey: boolean;
    isForeignKey: boolean;
    isUnique: boolean;
    defaultValue: string | null;
    comment: string | null;
    config: TColumnConfig;
}
