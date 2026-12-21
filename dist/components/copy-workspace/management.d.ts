import { CopyWorkspaceData } from './data';
export type Fields = Record<string, string | number | boolean | null>;
export type Section = {
    id: string;
    values: Fields;
    bounds: Fields;
    writable: boolean;
    nextDay: boolean;
    pending?: string;
};
export type Settings = {
    targets: {
        id: string;
        ownerName: string;
        ownerId: string;
        ownerType: string;
        business: string;
        scope: string;
    }[];
    target: string | null;
    sections: Section[];
    version: string;
    canWrite: boolean;
};
export declare function commandSender(): {
    busy: import('vue').Ref<boolean, boolean>;
    failed: import('vue').Ref<boolean, boolean>;
    submit: (save: NonNullable<CopyWorkspaceData["saveManagement"]>, view: string, payload: Record<string, unknown>) => Promise<boolean>;
};
export declare function label(key: string, english: boolean): string;
