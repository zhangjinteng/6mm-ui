import { Application, Decision, Host } from '../copy-applications/preview';
import { QueryBarValue } from '../query-bar';
import { TableSortState } from '../table';
import { Leader, People, PeopleAction, Trial, Business, Follow } from './people-model';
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
    ownerType?: string;
    evidence: string;
};
export interface CopySettingsData {
    load: ReadSettings;
    save?: (changes: Record<string, Values>) => Result<void>;
    businessGroups: SettingGroup[];
    applicationGroups: SettingGroup[];
    demo?: {
        current: (business: Business, fund: string) => {
            fund: string;
            budget: string;
            product: string;
        } | undefined;
        leaderActive: (business: Business) => boolean;
        setLeaderActive: (business: Business, active: boolean) => void;
        start: (business: Business, product: string, values: Values) => Result<void>;
    };
    frontendGroups: (business: Business, product?: string) => SettingGroup[];
    gradeFields: (business: Business) => SettingField[];
    gradeCommonFields: SettingField[];
    symbolsFor?: (product: string) => string[];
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
    openUserProfile?: (uid: string) => void;
    refreshPage?: (page: string) => Result<void>;
    followerStats?: (relations: Follow[], days: number) => Partial<Record<'roi' | 'net' | 'equityChange' | 'invested' | 'paid' | 'remaining' | 'floating' | 'winRate' | 'drawdown' | 'winsLosses' | 'completed' | 'allInvestment' | 'allPaid', string>>;
    applications?: Application[];
    readSettings?: (view: string, target?: string) => Promise<import('./management').Settings>;
    saveManagement?: (view: string, data: Record<string, unknown>) => Promise<{
        reference: string;
        outcome: 'updated' | 'replayed';
    }>;
    queryRecords?: (args: {
        view: string;
        page: number;
        size: number;
        filters: QueryBarValue;
        sort: TableSortState;
    }) => Promise<{
        rows: Record<string, unknown>[];
        total: number;
        canWrite?: boolean;
    }>;
    queryApplications?: (args: {
        page: number;
        size: number;
        filters: QueryBarValue;
        sort: TableSortState;
    }) => Promise<{
        rows: Application[];
        total: number;
    }>;
    getApplication?: (id: string) => Promise<Application>;
    decideApplication?: (row: Application, decision: Decision, reason: string, note: string) => Result<boolean>;
    people?: People;
    openRelated?: (target: 'trade-order' | 'asset-transfers' | 'main-account', reference: string, context: Record<string, string>) => void;
    orders?: OperationBook;
    accounts?: (follows: boolean) => Record<string, string>[];
    settings?: CopySettingsData;
    leaderConfigs?: (leader: Leader) => Record<string, string>[];
    leaderFavorites?: (leader: Leader) => Record<string, string>[];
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
        executions?: Record<string, string>[];
        events?: Record<string, string>[];
        blockers?: Record<string, string>[];
    };
    inspectReceipt?: (row: OperationRow) => Result<string>;
    reviewExecution?: (row: OperationRow, receipt: string, note: string) => Result<void>;
}
export declare const emptyOrders: OperationBook;
export {};
