import { Values, SettingsHost, SettingField } from './settings-model';
export declare const games: string[];
export declare function hasPeriods(product: string): boolean;
export declare function coinScope(host: SettingsHost, product: string, symbol: string): string;
export declare function coinEditorFields(product: string, available: SettingField[]): {
    label: string;
    hint: string;
    key: string;
    initial: string;
    kind: "number" | "switch" | "choice";
    min?: number;
    max?: number;
    step?: number;
    options?: string[];
    when?: [string, string];
    optional?: boolean;
    locked?: boolean;
}[];
export declare function coinError(values: Values, product: string, availablePeriods?: SettingField[]): "" | "最低杠杆不能超过最高杠杆" | "单笔最小金额不能超过单笔上限" | "累计限额不能低于单笔最小金额" | "未开奖金额上限不能低于单笔下注上限" | "请至少开放一个原玩法周期";
