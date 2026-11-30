import { Host } from '../copy-applications/preview';
import { IconName } from '../icon';
export type Area = 'copy' | 'assets' | 'report';
export type Section = 'lead' | 'follow' | 'execution' | 'config' | 'accounts' | 'ledger' | 'reports';
export type Screen = 'applications' | 'people' | 'operations' | 'settings' | 'assets' | 'reports';
export interface CopyPage {
    id: string;
    name: string;
    en: string;
    screen: Screen;
    section: Section;
    platformOnly?: boolean;
}
export declare const sections: Record<Section, {
    area: Area;
    name: string;
    en: string;
}>;
export declare const areas: {
    id: Area;
    name: string;
    en: string;
    icon: IconName;
}[];
export declare const pages: readonly CopyPage[];
export declare function findPage(host: Host, id: string): CopyPage | undefined;
export declare function previewPath(page: CopyPage, reference?: string): string;
