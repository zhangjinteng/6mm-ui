export type CmsCreateTarget = {
    value: string;
    label: string;
};
export type CmsMetadataScope = {
    space_id?: string;
    cms_source_type?: string;
    cms_tenant_id?: string;
    for_create?: 1;
    target_space_ids?: string[];
};
export declare function useCmsCreateScope<T>(load: (signal?: AbortSignal, scope?: CmsMetadataScope) => Promise<T>, apply: (metadata: T) => void): {
    enabled: boolean;
    pending: import('vue').Ref<boolean, boolean>;
    failure: import('vue').Ref<string, string>;
    scope: (creating: boolean, ids?: string[]) => CmsMetadataScope;
    update: (ids: string[]) => Promise<void>;
    reset: () => void;
};
