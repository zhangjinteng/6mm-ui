import { createOperations, OperationBook } from './operations-data';
import { grades } from './settings-model';
import { Host } from '../copy-applications/preview';
declare const owners: {
    ownerId: string;
    ownerType: string;
    ownerName: string;
}[];
export { grades };
export type Business = '合约' | '预测';
export type PeopleAction = '取消资格' | '恢复资格' | '解除申请限制' | '调整等级' | '锁定等级' | '解除锁定' | '暂停带单' | '开启带单';
type Owner = typeof owners[number];
type Restriction = {
    host: Host;
    allowReapply: boolean;
    reason: string;
    at: string;
};
export type Leader = Owner & {
    key: string;
    id: string;
    uid: string;
    executionUid: string;
    account: string;
    nickname: string;
    business: Business;
    grade: string;
    locked: boolean;
    service: string;
    needsConsent: boolean;
    restrictions: Restriction[];
    roi: string;
    pnl: string;
    equity: string;
    drawdown: string;
    winRate: string;
    applied: string;
    lastOrder: string;
};
export type Follow = Owner & {
    id: string;
    uid: string;
    executionUid: string;
    nickname: string;
    follower: string;
    leaderId: string;
    leaderKey: string;
    account: string;
    business: Business;
    product: string;
    status: string;
    budget: string;
    pnl: string;
    equity: string;
    fee: string;
    reserve: string;
    started: string;
    ended: string;
};
export type Trial = Pick<Follow, 'ownerId' | 'ownerType' | 'ownerName' | 'uid' | 'leaderKey' | 'leaderId' | 'nickname' | 'business' | 'product' | 'started'> & {
    id: string;
    account: string;
    status: string;
    budget: string;
    equity: string;
    pnl: string;
    roi: string;
    counts: string;
    ended: string;
};
export type Change = Owner & {
    id: string;
    leaderKey: string;
    leaderId: string;
    nickname: string;
    uid: string;
    business: Business;
    action: string;
    before: string;
    after: string;
    reason: string;
    operator: string;
    time: string;
    method: string;
};
export type People = {
    leaders: Leader[];
    relations: Follow[];
    trials: Trial[];
    changes: Change[];
};
export declare const actor: Record<Host, string>;
export declare function inScope(host: Host, ownerId: string): boolean;
export declare function qualification(leader: Leader): "正常" | "已取消";
export declare function createPeople(host?: Host, book?: OperationBook): People;
export declare function providePeople(host: () => Host, book: () => OperationBook): void;
export declare function usePeople(): People;
export declare function availableActions(leader: Leader, host: Host): PeopleAction[];
export declare function changeLeader(state: People, host: Host, key: string, action: PeopleAction, reason: string, options?: {
    grade?: string;
    allowReapply?: boolean;
}): "" | "当前身份或业务状态不允许此操作" | "请填写操作原因" | "当前没有可解除的申请限制" | "请选择不同的目标等级";
/** Book the simulated fills only into the matching trial wallet. */
export declare function simulationHistory(trial: Trial): {
    flows: {
        id: string;
        account: string;
        order: string;
        entry: string;
        amount: string;
        before: string;
        after: string;
        time: string;
    }[];
    orders: {
        id: string;
        time: string;
        product: string;
        status: string;
        pnl: string;
        reason: string;
    }[];
};
export declare function leaderStatistics(book: ReturnType<typeof createOperations>, leader: Leader, days: number): {
    periodPnl: string;
    followPnl: string;
    roi: string;
    winRate: string;
    winsLosses: string;
    drawdown: string;
};
export declare function leaderSubscriptions(relations: Follow[], leader: Leader): {
    occupied: number;
    executing: number;
    managed: string;
};
export declare function leaderTerms(leader: Leader, rules: Record<string, string>, rates: Record<string, string>): {
    cap: number;
    shareRate: string;
};
