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
    locked?: boolean;
}
export declare function numberField(key: string, label: string, initial: number, min: number, max: number, step?: number, hint?: string): SettingField;
export declare function switchField(key: string, label: string, initial?: boolean, hint?: string): SettingField;
export declare function choice(key: string, label: string, options: string[], initial?: string): SettingField;
export interface SettingGroup {
    title: string;
    hint?: string;
    fields: SettingField[];
}
export declare const pageTitles: Record<string, string>;
export declare const aliases: Record<string, string>;
export declare function pageAvailable(host: SettingsHost, page: string): boolean;
declare function createSettings(): {
    loadSettings(scope: string, fields: SettingField[]): Values;
    saveSettings(scope: string, values: Values): void;
};
export type ReadSettings = ReturnType<typeof createSettings>['loadSettings'];
export declare function provideSettings(): {
    loadSettings(scope: string, fields: SettingField[]): Values;
    saveSettings(scope: string, values: Values): void;
};
export declare function useSettings(): {
    loadSettings(scope: string, fields: SettingField[]): Values;
    saveSettings(scope: string, values: Values): void;
};
export declare function validateFields(fields: SettingField[], values: Values): string;
export declare const businessGroups: SettingGroup[];
export declare const fixedRules: string[][];
export declare function applicationGroups(): SettingGroup[];
export declare const grades: string[];
export declare const gradeCommonFields: SettingField[];
export declare function gradeFields(business: Business): SettingField[];
export declare function gradeError(values: Values): string;
export {};
