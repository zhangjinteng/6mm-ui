import { Values, SettingsHost } from './settings-model';
export declare const games: string[];
export declare const periods: string[];
export declare function hasPeriods(product: string): boolean;
export declare function coinScope(host: SettingsHost, product: string, symbol: string): string;
export declare function coinError(values: Values, product: string): "" | "单笔最小金额不能超过单笔上限" | "最低杠杆不能超过最高杠杆" | "累计限额不能低于单笔最小金额" | "请至少开放一个原玩法周期";
export declare function demoAmount(values: Values): string;
