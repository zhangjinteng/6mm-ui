export type SettingsHost = 'platform' | 'white-label' | 'merchant';
export type Business = '合约' | '预测';
export type Values = Record<string, string>;
export interface SettingField {
    key: string;
    label: string;
    initial: string;
    kind: 'number' | 'switch' | 'choice';
    min?: number;
    max?: number;
    step?: number;
    options?: string[];
    hint?: string;
    when?: [string, string];
    optional?: boolean;
    locked?: boolean;
}
export declare function numberField(key: string, label: string, initial: number | string, min: number, max: number, step?: number, hint?: string): SettingField;
export interface SettingGroup {
    panel?: 'leader' | 'follower';
    title: string;
    hint?: string;
    fields: SettingField[];
}
export declare const pageTitles: Record<string, string>;
export declare const aliases: Record<string, string>;
export declare function pageAvailable(host: SettingsHost, page: string): boolean;
export type ReadSettings = (scope: string, fields: SettingField[]) => Values;
export declare function validateFields(fields: SettingField[], values: Values): string;
export declare const fixedRules: string[][];
export declare const tagGuide: string[][];
export declare const grades: string[];
export declare function gradeError(values: Values): string;
