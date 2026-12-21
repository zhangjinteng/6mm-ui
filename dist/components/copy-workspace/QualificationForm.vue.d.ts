import { TableRow } from '../table';
import { CopyWorkspaceData } from './data';
type __VLS_Props = {
    row: TableRow;
    platform: boolean;
    save: NonNullable<CopyWorkspaceData['saveManagement']>;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    saved: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onSaved?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
