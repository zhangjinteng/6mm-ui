import { OperationBook } from './operations-data';
import { QueryBarValue } from '../query-bar';
interface Detail {
    id: string;
    page: string;
    time: string;
}
export declare function reportRows(book: OperationBook, page: string, filters: QueryBarValue): {
    id: string;
    period: string;
    identity: string;
    owner: string;
    business: string;
    users: number;
    orders: number;
    closed: number;
    volume: string;
    stake: string;
    net: string;
    winRate: string;
    skipped: number;
    pending: number;
    batches: number;
    due: string;
    paid: string;
    recovery: string;
    details: Detail[];
}[];
export {};
