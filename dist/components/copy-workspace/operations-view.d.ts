import { OperationPage, OperationRow } from './operations-data';
export declare function translate(v: unknown, locale: string): string;
export declare const titles: Record<OperationPage, string>;
export declare const idLabels: Record<OperationPage, string>;
export declare function fieldLabel(key: string, page: OperationPage): string;
export declare function columnKeys(page: OperationPage, summary: boolean, platform: boolean): string[];
export declare function summarizeLosses(rows: OperationRow[]): OperationRow[];
export declare function lossWindow(rows: OperationRow[], settlements: OperationRow[], date: unknown): OperationRow[];
