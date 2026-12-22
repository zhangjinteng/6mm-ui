export declare const MmCopyWorkspacePreview: {
    new (...args: any[]): import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
        host: import('./people-model').Host;
        symbolIcon?: (symbol: string) => string | undefined;
        data?: import('./data').CopyWorkspaceData;
        page: string;
        reference?: string;
    }> & Readonly<{
        onNavigate?: ((page: string, reference?: string | undefined) => any) | undefined;
    }>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
        navigate: (page: string, reference?: string | undefined) => any;
    }, import('vue').PublicProps, {}, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {}, any, import('vue').ComponentProvideOptions, {
        P: {};
        B: {};
        D: {};
        C: {};
        M: {};
        Defaults: {};
    }, Readonly<{
        host: import('./people-model').Host;
        symbolIcon?: (symbol: string) => string | undefined;
        data?: import('./data').CopyWorkspaceData;
        page: string;
        reference?: string;
    }> & Readonly<{
        onNavigate?: ((page: string, reference?: string | undefined) => any) | undefined;
    }>, {}, {}, {}, {}, {}>;
    __isFragment?: never;
    __isTeleport?: never;
    __isSuspense?: never;
} & import('vue').ComponentOptionsBase<Readonly<{
    host: import('./people-model').Host;
    symbolIcon?: (symbol: string) => string | undefined;
    data?: import('./data').CopyWorkspaceData;
    page: string;
    reference?: string;
}> & Readonly<{
    onNavigate?: ((page: string, reference?: string | undefined) => any) | undefined;
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    navigate: (page: string, reference?: string | undefined) => any;
}, string, {}, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps & {
    name: string;
    supportsRecords: boolean;
    supportsManagement: boolean;
    supportsProducts: boolean;
};
export type { CopyWorkspaceData, CopySettingsData } from './data';
