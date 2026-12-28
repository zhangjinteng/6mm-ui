import { CopyWorkspaceData } from './data';
import { CopyPage } from './navigation';
type __VLS_Props = {
    host: CopyWorkspaceData['host'];
    page: CopyPage;
    reference?: string;
    related?: CopyWorkspaceData['openRelated'];
    save?: CopyWorkspaceData['saveManagement'];
    load: NonNullable<CopyWorkspaceData['queryRecords']>;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
