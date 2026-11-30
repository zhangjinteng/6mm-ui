import { ProTableColumn } from '../pro-table';
import { QueryBarField, QueryBarValue } from '../query-bar';
import { TableRow } from '../table';
export type PeoplePage = 'copy-leaders' | 'copy-leader-changes' | 'copy-follow-accounts' | 'copy-trials';
export declare const peopleTitles: {
    'copy-leaders': string;
    'copy-leader-changes': string;
    'copy-follow-accounts': string;
    'copy-trials': string;
};
export declare function peopleColumns(page: PeoplePage, platform: boolean, t: (value: unknown) => string, days?: number): ProTableColumn[];
export declare function peopleFields(page: PeoplePage, platform: boolean, t: (value: unknown) => string, owners: string[]): QueryBarField[];
export declare function matchPeople(row: TableRow, filters: QueryBarValue): boolean;
