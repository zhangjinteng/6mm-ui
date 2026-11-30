import { Host } from '../copy-applications/preview';
import { QueryBarValue } from '../query-bar';
export interface OperationRow extends Record<string, string> {
    id: string;
    uid: string;
    leaderId: string;
    leaderUid: string;
    nickname: string;
    ownerId: string;
    ownerName: string;
    ownerType: string;
    business: string;
    product: string;
    time: string;
    status: string;
}
export declare const operationPages: {
    readonly 'copy-lead-orders': "leadOrders";
    readonly 'copy-follow-orders': "followOrders";
    readonly 'copy-executions': "executions";
    readonly 'copy-settlements': "settlements";
    readonly 'copy-exit-losses': "losses";
    readonly 'copy-share-ledger': "ledger";
};
export type OperationPage = keyof typeof operationPages;
export type OperationBook = Record<typeof operationPages[OperationPage], OperationRow[]>;
export declare function createOperations(host: Host): OperationBook;
export declare function selectOperationRows(rows: OperationRow[], filters: QueryBarValue): OperationRow[];
export declare function operationAccountStats(book: OperationBook, account: string): {
    budget: string;
    pnl: string;
    fee: string;
    equity: string;
    reserve: string;
};
