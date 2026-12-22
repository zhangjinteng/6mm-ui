import { Host } from '../copy-applications/preview';
import { CopyWorkspaceData } from './data';
type __VLS_Props = {
    host: Host;
    symbolIcon?: (symbol: string) => string | undefined;
    data?: CopyWorkspaceData;
    page: string;
    reference?: string;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    navigate: (page: string, reference?: string | undefined) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onNavigate?: ((page: string, reference?: string | undefined) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
