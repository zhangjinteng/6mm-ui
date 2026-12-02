import { CopyWorkspaceData } from './data';
import { SettingsHost } from './settings-model';
type __VLS_Props = {
    host: SettingsHost;
    data: CopyWorkspaceData;
    page: string;
    authorized?: boolean;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    navigate: (page: string, reference?: string | undefined) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onNavigate?: ((page: string, reference?: string | undefined) => any) | undefined;
}>, {
    authorized: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
