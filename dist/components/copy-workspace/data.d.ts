import { Application, Decision, Host } from '../copy-applications/preview';
import { Leader, People, PeopleAction, Trial, Business } from './people-model';
import { OperationBook, OperationRow } from './operations-data';
import { ReadSettings, SettingField, SettingGroup, Values } from './settings-model';
type Result<T> = T | Promise<T>;
type Stats = Record<'roi' | 'periodPnl' | 'followPnl' | 'winRate' | 'drawdown' | 'winsLosses', string>;
type Tag = {
    index: number;
    name: string;
    kind: string;
    period: string;
    rule: string;
};
type TagMatch = {
    id: string;
    uid: string;
    nickname: string;
    owner: string;
    evidence: string;
};
export interface CopySettingsData {
    load: ReadSettings;
    save?: (changes: Record<string, Values>) => Result<void>;
    businessGroups: SettingGroup[];
    applicationGroups: SettingGroup[];
    frontendGroups: (business: Business) => SettingGroup[];
    gradeFields: (business: Business) => SettingField[];
    gradeCommonFields: SettingField[];
    symbols: string[];
    coinFields: (product: string, symbol: string) => SettingField[];
    coinValues: (product: string, symbol: string) => Values;
    tags: (business: Business) => Tag[];
    tagFields: (index: number) => SettingField[];
    matches: (business: Business, tag: Tag) => TagMatch[];
}
export interface CopyWorkspaceData {
    host: Host;
    scopeKey: string;
    applications?: Application[];
    decideApplication?: (row: Application, decision: Decision, reason: string, note: string) => Result<boolean>;
    people?: People;
    orders?: OperationBook;
    accounts?: (follows: boolean) => Record<string, string>[];
    settings?: CopySettingsData;
    leaderStats?: (leader: Leader, days: number) => Stats;
    leaderTerms?: (leader: Leader) => {
        cap: number;
        shareRate: string;
    };
    actions?: (leader: Leader) => PeopleAction[];
    changeLeader?: (leader: Leader, action: PeopleAction, reason: string, options: {
        grade: string;
        allowReapply: boolean;
    }) => Result<string>;
    simulationHistory?: (trial: Trial) => {
        orders: Record<string, string>[];
        flows: Record<string, string>[];
    };
    inspectReceipt?: (row: OperationRow) => Result<string>;
    reviewExecution?: (row: OperationRow, receipt: string, note: string) => Result<void>;
}
export declare const emptyOrders: OperationBook;
export {};
