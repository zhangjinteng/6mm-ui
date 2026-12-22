import { CopyWorkspaceData } from './data';
import { SettingsHost } from './settings-model';
type __VLS_Props = {
    host: SettingsHost;
    symbolIcon?: (symbol: string) => string | undefined;
    load: (view: string, target?: string) => Promise<unknown>;
    save?: CopyWorkspaceData['saveManagement'];
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
