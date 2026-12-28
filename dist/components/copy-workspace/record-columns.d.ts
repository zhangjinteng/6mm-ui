import { TableColumn } from '../table';
import { QueryBarField } from '../query-bar';
export declare function recordLayout(page: string, platform: boolean, english: boolean): {
    columns: TableColumn<import('..').TableRow>[];
    details: TableColumn<import('..').TableRow>[];
    fields: QueryBarField[];
    format: (key: string, value: unknown) => string;
};
