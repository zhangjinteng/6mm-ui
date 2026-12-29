export interface BrandDomain { domain: string; is_primary: boolean; domain_role?: 'website' | 'api' | 'ws' }
export interface BrandDomainDraft extends BrandDomain { key: number; existing: boolean }
export interface SiteBrandAssets {
  color_primary?: string | null
  template_id?: 'template-1' | 'template-2' | '6mm' | null
  logo_url?: string | null
  logo_dark_url?: string | null
  logo_text?: string | null
  favicon_url?: string | null
  brand_revision?: string
}
export interface BrandDomainSite extends SiteBrandAssets {
  site_id: string
  site_name: string
  domains: BrandDomain[]
  config_version: string
  revision: string
  roles_revision?: string
  has_unpublished_endpoints?: boolean
  updated_at?: string | null
}
export interface TenantBrandDetail {
  tenant_id: string
  tenant_name: string
  sites: BrandDomainSite[]
  can_edit?: boolean
  domain_mode?: 'manual' | 'managed'
  can_remove_last_manual_domain?: boolean
  show_primary_domain_settings?: boolean
  selectable_template_ids?: NonNullable<SiteBrandAssets['template_id']>[]
}
export interface TenantBrandSaveInput extends SiteBrandAssets {
  site_id: string
  site_name?: string
  expected_site_name?: string
  expected_revision: string
  expected_roles_revision?: string
  expected_config_version: string
  expected_brand_revision?: string
  domains: BrandDomain[]
  confirm_remove_last_domain?: true
}
export interface TenantBrandSaveResult { changed: boolean; site_name?: string; config_version?: string; snapshot_version?: string; revision?: string; roles_revision?: string; brand_revision?: string; updated_at?: string }
export interface TenantBrandSettingsProps {
  allowSiteRename?: boolean
  bindingRequest?: DomainBindingRequest
  domainRemovalWarning?: (siteId: string) => Promise<string>
  saveDomainQuota?: (siteId: string, limit: number) => Promise<{quota: DomainQuota}>
  load: (signal: AbortSignal) => Promise<TenantBrandDetail>
  save: (input: TenantBrandSaveInput) => Promise<TenantBrandSaveResult>
  uploadImage?: (siteId: string, file: File, signal: AbortSignal) => Promise<import('../../services/media-upload').MediaUploadResult>
  canEdit?: boolean
  fullPage?: boolean
  formatUpdatedAt?: (value: string) => string
  email?: TenantEmailAdapter
}
export interface DomainBindingRow {
  role?: 'api'|'ws'
  ownershipVerified?: boolean
  dnsAutoChecking?: boolean
  dnsCheckExpired?: boolean
  progress?: {certificateStatus?:string; deploymentStatus?:string; domainStatus?:string}
  dependencies?: {domain:string; status:string}[]
  domain: string; status: string; error?: string | null; retryable?: boolean; canRetryEarly?: boolean
  dnsRecords: {type: string; name: string; values: string[]; ownershipZone?: string; verified?: boolean}[]
}
export interface DomainQuota { used: number; limit: number }
export type DomainBindingRequest = (
  siteId: string, action: 'list'|'prepare'|'verifyOwnership'|'verify'|'remove'|'removeLast'|'retry',
  domain?: string, expectedVersion?: string, options?: { background?: boolean }
) => Promise<{bindings: DomainBindingRow[]; quota?: DomainQuota; apexReady?: boolean}>

export interface TenantEmailConfig {
  site_id: string
  version: string
  publication_version: string
  site_name: string
  logo_url: string
  default_locale: string
  source: 'rows' | 'legacy' | 'default'
  resource_hosts: string[]
  can_publish: boolean
}
export interface TenantEmailSaveInput {
  site_id: string
  expected_version: string
  site_name?: string
  logo_url?: string
  default_locale?: string
}
export interface TenantEmailSaveResult { changed: boolean; detail: TenantEmailConfig }
export interface TenantEmailAdapter {
  load: (siteId: string, signal: AbortSignal) => Promise<TenantEmailConfig>
  save: (input: TenantEmailSaveInput) => Promise<TenantEmailSaveResult>
}

export function normalizeBrandDomains(rows: BrandDomain[]): BrandDomain[] {
  return rows.map(row => ({ domain: row.domain.trim().toLowerCase().replace(/^([^:]+)\.$/, '$1'), is_primary: row.is_primary,
    ...(row.domain_role ? { domain_role: row.domain_role } : {}) }))
}
export function brandDomainsEqual(a: BrandDomain[], b: BrandDomain[]): boolean {
  const sorted = (rows: BrandDomain[]) => JSON.stringify(normalizeBrandDomains(rows).sort((a, b) => a.domain.localeCompare(b.domain)))
  return sorted(a) === sorted(b)
}
function privateIPv4(host: string): boolean {
  if (!/^(?:\d{1,3}\.){3}\d{1,3}$/.test(host)) return false
  const parts = host.split('.')
  if (parts.some(part => Number(part) > 255 || String(Number(part)) !== part)) return false
  const [a, b] = parts.map(Number)
  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)
}

export function brandDomainError(rows: BrandDomain[], english = false, manualDomains = false): string {
  if (rows.length > 20) return english ? 'Up to 20 domains are supported.' : '访问域名最多 20 个'
  if (!rows.length) return english ? 'At least one domain is required.' : '请保留至少一个站点域名'
  if (rows.some(row => row.is_primary && row.domain_role && row.domain_role !== 'website')) {
    return english ? 'Only a website can be primary.' : '只有网站域名可以设为主域名'
  }
  if (rows.filter(row => row.is_primary).length !== 1) return english ? 'Select exactly one primary domain.' : '请指定一个主域名'
  const normalized = normalizeBrandDomains(rows)
  const names = normalized.map(row => row.domain)
  if (new Set(names).size !== names.length) return english ? 'Domains must be unique.' : '域名不能重复'
  for (const {domain, domain_role} of normalized) {
    let host = domain
    if (manualDomains && domain.includes(':')) {
      const address = /^([^:]+):([1-9]\d{0,4})$/.exec(domain)
      if (!address || Number(address[2]) > 65535 || domain.length > 253) {
        return english ? 'Enter a domain and port (1–65535), e.g. 123.test:1231.' : '请输入域名和有效端口（1–65535），例如 123.test:1231'
      }
      host = address[1]
      if ((domain_role === 'api' || domain_role === 'ws') && privateIPv4(host)) continue
    }
    if (/^(?=.{1,253}$)(?:\*\.)?(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(host)) continue
    if (manualDomains) return english ? 'Enter a full domain with an optional port (1–65535), without a protocol or path. Use Punycode for internationalized domains.' : '请输入完整域名，可带端口（1–65535），不包含协议或路径；国际化域名请使用 Punycode'
    return english ? 'Enter a full domain without a protocol, port, or path. Use Punycode for internationalized domains.' : '请输入完整域名，不包含协议、端口或路径；国际化域名请使用 Punycode'
  }
  return ''
}
