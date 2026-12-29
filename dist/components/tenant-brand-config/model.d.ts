export interface BrandDomain {
    domain: string;
    is_primary: boolean;
    domain_role?: 'website' | 'api' | 'ws';
}
export interface BrandDomainDraft extends BrandDomain {
    key: number;
    existing: boolean;
}
export interface SiteBrandAssets {
    color_primary?: string | null;
    template_id?: 'template-1' | 'template-2' | '6mm' | null;
    logo_url?: string | null;
    logo_dark_url?: string | null;
    logo_text?: string | null;
    favicon_url?: string | null;
    brand_revision?: string;
}
export interface BrandDomainSite extends SiteBrandAssets {
    site_id: string;
    site_name: string;
    domains: BrandDomain[];
    config_version: string;
    revision: string;
    roles_revision?: string;
    has_unpublished_endpoints?: boolean;
    updated_at?: string | null;
}
export interface TenantBrandDetail {
    tenant_id: string;
    tenant_name: string;
    sites: BrandDomainSite[];
    can_edit?: boolean;
    domain_mode?: 'manual' | 'managed';
    can_remove_last_manual_domain?: boolean;
    show_primary_domain_settings?: boolean;
    selectable_template_ids?: NonNullable<SiteBrandAssets['template_id']>[];
}
export interface TenantBrandSaveInput extends SiteBrandAssets {
    site_id: string;
    site_name?: string;
    expected_site_name?: string;
    expected_revision: string;
    expected_roles_revision?: string;
    expected_config_version: string;
    expected_brand_revision?: string;
    domains: BrandDomain[];
    confirm_remove_last_domain?: true;
}
export interface TenantBrandSaveResult {
    changed: boolean;
    site_name?: string;
    config_version?: string;
    snapshot_version?: string;
    revision?: string;
    roles_revision?: string;
    brand_revision?: string;
    updated_at?: string;
}
export interface TenantBrandSettingsProps {
    allowSiteRename?: boolean;
    bindingRequest?: DomainBindingRequest;
    domainRemovalWarning?: (siteId: string) => Promise<string>;
    saveDomainQuota?: (siteId: string, limit: number) => Promise<{
        quota: DomainQuota;
    }>;
    load: (signal: AbortSignal) => Promise<TenantBrandDetail>;
    save: (input: TenantBrandSaveInput) => Promise<TenantBrandSaveResult>;
    uploadImage?: (siteId: string, file: File, signal: AbortSignal) => Promise<import('../../services/media-upload').MediaUploadResult>;
    canEdit?: boolean;
    fullPage?: boolean;
    formatUpdatedAt?: (value: string) => string;
    email?: TenantEmailAdapter;
}
export interface DomainBindingRow {
    role?: 'api' | 'ws';
    ownershipVerified?: boolean;
    dnsAutoChecking?: boolean;
    dnsCheckExpired?: boolean;
    progress?: {
        certificateStatus?: string;
        deploymentStatus?: string;
        domainStatus?: string;
    };
    dependencies?: {
        domain: string;
        status: string;
    }[];
    domain: string;
    status: string;
    error?: string | null;
    retryable?: boolean;
    canRetryEarly?: boolean;
    dnsRecords: {
        type: string;
        name: string;
        values: string[];
        ownershipZone?: string;
        verified?: boolean;
    }[];
}
export interface DomainQuota {
    used: number;
    limit: number;
}
export type DomainBindingRequest = (siteId: string, action: 'list' | 'prepare' | 'verifyOwnership' | 'verify' | 'remove' | 'removeLast' | 'retry', domain?: string, expectedVersion?: string, options?: {
    background?: boolean;
}) => Promise<{
    bindings: DomainBindingRow[];
    quota?: DomainQuota;
    apexReady?: boolean;
}>;
export interface TenantEmailConfig {
    site_id: string;
    version: string;
    publication_version: string;
    site_name: string;
    logo_url: string;
    default_locale: string;
    source: 'rows' | 'legacy' | 'default';
    resource_hosts: string[];
    can_publish: boolean;
}
export interface TenantEmailSaveInput {
    site_id: string;
    expected_version: string;
    site_name?: string;
    logo_url?: string;
    default_locale?: string;
}
export interface TenantEmailSaveResult {
    changed: boolean;
    detail: TenantEmailConfig;
}
export interface TenantEmailAdapter {
    load: (siteId: string, signal: AbortSignal) => Promise<TenantEmailConfig>;
    save: (input: TenantEmailSaveInput) => Promise<TenantEmailSaveResult>;
}
export declare function normalizeBrandDomains(rows: BrandDomain[]): BrandDomain[];
export declare function brandDomainsEqual(a: BrandDomain[], b: BrandDomain[]): boolean;
export declare function brandDomainError(rows: BrandDomain[], english?: boolean, manualDomains?: boolean): string;
