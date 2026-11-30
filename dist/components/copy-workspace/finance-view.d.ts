import { QueryBarField } from '../query-bar';
import { ProTableColumn } from '../pro-table';
export type Text = readonly [string, string];
export type Field = readonly [string, string, string, number?];
export declare function tableColumns(spec: readonly Field[], en: boolean): ProTableColumn[];
export declare function choice(key: string, name: string, options: readonly (readonly [string, string])[]): QueryBarField;
export declare function downloadTable(title: string, columns: ProTableColumn[], rows: Record<string, unknown>[]): void;
