<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import { useLocale } from '../../composables/use-locale'
import { message } from '../../services/message'
import { MmButton } from '../button'
import { MmDialog } from '../dialog'
import { MmIcon } from '../icon'
import { MmInput } from '../input'
import { MmLoading } from '../loading'
import { MmRadio } from '../radio'
import { MmSelect } from '../select'
import ContentCoverUpload from '../../cms/views/content/components/ContentCoverUpload.vue'
import TenantEmailSettings from './TenantEmailSettings.vue'
import DomainBindingPanel from './DomainBindingPanel.vue'
const managedDomains = ref<string[]>([])
import type { TenantEmailConfig } from './model'
import themeOnePreview from './previews/template-1-light.png'
import themeTwoPreview from './previews/template-2-light.png'
import sixMmPreview from './previews/6mm.jpg'
import { brandDomainError, brandDomainsEqual, normalizeBrandDomains, type BrandDomainDraft, type BrandDomainSite,
  type TenantBrandDetail, type TenantBrandSettingsProps } from './model'

defineOptions({ name: 'MmTenantBrandSettings' })
const props = withDefaults(defineProps<TenantBrandSettingsProps>(), { canEdit: true, fullPage: true })
const emit = defineEmits<{ saved: []; close: [] }>()
const { locale } = useLocale()
const english = computed(() => locale.value === 'en-US')
const copy = computed(() => english.value ? {
  title: 'Brand settings', description: 'Manage site domains, templates and brand appearance.', updated: 'Last updated',
  tab: 'Domains', templates: 'Templates', appearance: 'Brand appearance', titleDomains: 'Access domains', add: 'Add domain', site: 'Site', address: 'Access domain', type: 'Domain type',
  primary: 'Primary domain', backup: 'Backup domain', setPrimary: 'Set primary domain', remove: 'Remove domain',
  emptySites: 'No sites are configured.', empty: 'No access domains.',
  loadFailed: 'Could not load domain settings.', saveFailed: 'Could not save. Your changes are preserved; reload if this configuration changed elsewhere.',
  reload: 'Reload', discardReload: 'Discard and reload', save: 'Save settings', saved: 'Current settings are saved', dirty: 'You have unsaved changes',
  readonly: 'Read-only: you do not have permission to save.', discard: 'Discard changes', cancel: 'Cancel', close: 'Close',
  confirm: 'Confirm brand changes', confirmText: 'Save the template, brand appearance and domains? Removed domains will no longer provide access to this site.', removed: 'Removed access domains',
  confirmSave: 'Confirm save', switchTitle: 'Discard unsaved domain changes?', switchSite: 'Switch site',
} : {
  title: '品牌配置', description: '管理所属站点的域名、模板和品牌外观。', updated: '最近更新',
  tab: '域名', templates: '模板', appearance: '品牌外观', titleDomains: '访问域名', add: '添加域名', site: '站点', address: '访问域名', type: '域名类型',
  primary: '主域名', backup: '备用域名', setPrimary: '设为主域名', remove: '删除域名',
  emptySites: '尚未配置站点', empty: '暂无访问域名',
  loadFailed: '域名配置读取失败', saveFailed: '保存失败，修改已保留；如配置已被其他操作员修改，请放弃并重新加载后再保存。',
  reload: '重新加载', discardReload: '放弃并重新加载', save: '保存配置', saved: '当前配置已保存', dirty: '有未保存的修改',
  readonly: '当前为只读模式，暂无保存权限。', discard: '放弃修改', cancel: '取消', close: '关闭',
  confirm: '确认品牌配置变更', confirmText: '确认保存当前站点的模板、品牌外观和域名配置？移除的域名将不再提供此站点的访问入口。', removed: '移除的访问域名',
  confirmSave: '确认保存', switchTitle: '放弃未保存的域名修改？', switchSite: '切换站点',
})
const id = useId()
const detail = ref<TenantBrandDetail | null>(null)
const loading = ref(false), saving = ref(false), loadFailed = ref(false), saveError = ref('')
const uploadFailed = ref(false)
const selectedSiteId = ref(''), pendingSiteId = ref('')
const confirmVisible = ref(false), switchVisible = ref(false)
const removalWarning = ref('')
const draft = ref<BrandDomainDraft[]>([])
type BrandTab = 'domains' | 'templates' | 'appearance' | 'email'
const tabs = computed<BrandTab[]>(() => {
  const result: BrandTab[] = ['domains']
  if (selectableThemes.value.length) result.push('templates')
  result.push('appearance')
  if (props.email) result.push('email')
  return result
})
const activeTab = ref<BrandTab>('domains')
const emailVisited = ref(false), emailDirty = ref(false), emailBusy = ref(false)
const templateId = ref<NonNullable<BrandDomainSite['template_id']>>('template-1'), logoUrl = ref(''), logoDarkUrl = ref(''), faviconUrl = ref('')
const logoUploading = ref(false), logoDarkUploading = ref(false), faviconUploading = ref(false)
const logoText = ref('')
const colorOverride = ref<string | null>(null)
const templateColor = computed(() => (themes.find(theme => theme.id === templateId.value) ?? legacyDefaultTheme).color)
const color = computed(() => colorOverride.value ?? templateColor.value)
const validColor = computed(() => /^#[0-9A-F]{6}$/.test(color.value))
function setColor(event: Event) { colorOverride.value = (event.target as HTMLInputElement).value.toUpperCase() }
const uploading = computed(() => logoUploading.value || logoDarkUploading.value || faviconUploading.value)
const legacyDefaultTheme = { id: 'template-1' as const, name: '模板1', english: 'Template 1', preview: themeOnePreview, color: '#FFB13F' }
const themes = [
  { id: '6mm' as const, name: '6MM', english: '6MM', preview: sixMmPreview, color: '#0ACCAA' },
  legacyDefaultTheme,
  { id: 'template-2' as const, name: '模板2', english: 'Template 2', preview: themeTwoPreview, color: '#B7F214' },
]
let nextKey = 0, controller: AbortController | undefined, disposed = false
const selectedSite = computed(() => detail.value?.sites.find(site => site.site_id === selectedSiteId.value))
const siteName = ref(''), siteNameError = ref('')
const nameChanged = computed(() => props.allowSiteRename && !!selectedSite.value && siteName.value.trim() !== selectedSite.value.site_name)
const nameError = computed(() => !props.allowSiteRename ? '' : !siteName.value.trim()
  ? (english.value ? 'Enter a site name.' : '请输入站点名称') : siteNameError.value)
const savedTemplateId = computed(() => selectedSite.value?.template_id ?? 'template-1')
const selectableThemes = computed(() => {
  if (!detail.value) return []
  const ids = detail.value.selectable_template_ids
  return ids === undefined ? themes : themes.filter(theme => ids.includes(theme.id))
})
const selectableTemplate = (id: typeof templateId.value) => selectableThemes.value.some(theme => theme.id === id)
const shownThemes = computed(() => themes.filter(theme => selectableTemplate(theme.id) || theme.id === savedTemplateId.value))
const editable = computed(() => props.canEdit && detail.value?.can_edit !== false)
const manualDomains = computed(() => detail.value?.domain_mode === 'manual')
const manualRoles = computed(() => manualDomains.value && !!selectedSite.value?.roles_revision)
const roleOptions = computed(() => [
  { value: 'website', label: english.value ? 'Website' : '网站 (Website)' },
  { value: 'api', label: 'API' }, { value: 'ws', label: 'WS' },
])
const showDomainRoles = ref(false)
const showDomainRoleSettings = computed(() => detail.value?.show_primary_domain_settings !== false)
const hasRoleToggle = computed(() => props.fullPage && !manualDomains.value && !!props.bindingRequest)
const canEditDomains = computed(() => editable.value && (manualDomains.value || !!props.bindingRequest))
const isSaving = computed(() => saving.value || uploading.value || emailBusy.value)
const busy = computed(() => loading.value || isSaving.value)
const brandDirty = computed(() => !!selectedSite.value && (nameChanged.value || templateId.value !== savedTemplateId.value
  || colorOverride.value !== (selectedSite.value.color_primary ?? null)
  || logoText.value.trim() !== (selectedSite.value.logo_text ?? '')
  || logoDarkUrl.value !== (selectedSite.value.logo_dark_url ?? '') || logoUrl.value !== (selectedSite.value.logo_url ?? '') || faviconUrl.value !== (selectedSite.value.favicon_url ?? '')))
const brandDraftDirty = computed(() => !!selectedSite.value && (!brandDomainsEqual(draft.value, selectedSite.value.domains) || brandDirty.value))
const dirty = computed(() => brandDraftDirty.value || emailDirty.value)
const endpointsPending = computed(() => manualRoles.value && selectedSite.value?.has_unpublished_endpoints === true)
const publishedWithoutDomains = computed(() => !!selectedSite.value && selectedSite.value.config_version !== '0' && selectedSite.value.domains.length === 0)
const emptyDomainDraft = computed(() => selectedSite.value?.domains.length === 0 && draft.value.length === 0)
const removingLast = computed(() => manualDomains.value && detail.value?.can_remove_last_manual_domain === true
  && selectedSite.value?.domains.filter(row => !row.domain_role || row.domain_role === 'website' || !row.domain.includes(':')).length === 1
  && selectedSite.value.config_version !== '0' && draft.value.length === 0)
const validationError = computed(() => {
  if (removingLast.value && brandDirty.value) return english.value ? 'Save brand changes separately before removing the last domain.' : '解绑最后一个域名须单独保存，请先恢复域名并保存品牌修改。'
  return (!emptyDomainDraft.value && !removingLast.value && brandDomainError(draft.value, english.value, manualDomains.value)) || (validColor.value ? '' : english.value ? 'Enter a color in #RRGGBB format.' : '请输入 #RRGGBB 格式的主题色。')
})
const canSaveBrand = computed(() => editable.value && !busy.value && !!selectedSite.value && !loadFailed.value
  && !nameError.value && !validationError.value && (brandDraftDirty.value || endpointsPending.value))
const primaryKey = computed(() => draft.value.find(row => row.is_primary)?.key)
const siteOptions = computed(() => detail.value?.sites.map(site => ({ label: `${site.site_name} · ${site.site_id}`, value: site.site_id })) ?? [])
const removedDomains = computed(() => selectedSite.value?.domains.filter(row => !normalizeBrandDomains(draft.value).some(next => next.domain === row.domain)).map(row => row.domain) ?? [])
const updatedAt = computed(() => {
  const value = selectedSite.value?.updated_at
  if (!value) return '—'
  if (props.formatUpdatedAt) return props.formatUpdatedAt(value)
  const date = new Date(value.replace(' ', 'T'))
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat(english.value ? 'en-GB' : 'zh-CN', {
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(date)
})
function useSite(site: BrandDomainSite): void {
  if (selectedSiteId.value !== site.site_id) { managedDomains.value = []; showDomainRoles.value = false }
  selectedSiteId.value = site.site_id
  siteName.value = site.site_name
  siteNameError.value = ''
  colorOverride.value = site.color_primary ?? null
  logoText.value = site.logo_text ?? ''
  draft.value = site.domains.map(row => ({ ...row, key: ++nextKey, existing: true }))
  templateId.value = site.template_id ?? 'template-1'; logoUrl.value = site.logo_url ?? ''; logoDarkUrl.value = site.logo_dark_url ?? ''; faviconUrl.value = site.favicon_url ?? ''
  saveError.value = ''
}
async function load(): Promise<void> {
  if (busy.value) return
  controller?.abort(); controller = new AbortController()
  loading.value = true; loadFailed.value = false; saveError.value = ''
  try {
    const result = await props.load(controller.signal)
    if (disposed) return
    detail.value = result
    if (!tabs.value.includes(activeTab.value)) activeTab.value = 'domains'
    const site = result.sites.find(site => site.site_id === selectedSiteId.value) ?? result.sites[0]
    if (site) useSite(site)
    else { selectedSiteId.value = ''; draft.value = [] }
  } catch { if (!disposed) loadFailed.value = true }
  finally { if (!disposed) loading.value = false }
}
function selectSite(value: string): void {
  if (busy.value || value === selectedSiteId.value || !detail.value?.sites.some(site => site.site_id === value)) return
  if (dirty.value) { pendingSiteId.value = value; switchVisible.value = true; return }
  useSite(detail.value.sites.find(site => site.site_id === value)!)
}
function confirmSwitch(): void {
  if (busy.value) return
  const site = detail.value?.sites.find(site => site.site_id === pendingSiteId.value)
  if (site) useSite(site)
  switchVisible.value = false
}
function addDomain(): void {
  if (busy.value || !editable.value || !manualDomains.value || !selectedSite.value || draft.value.length >= 20) return
  draft.value.push({ key: ++nextKey, domain: '', is_primary: !draft.value.some(row => row.is_primary), existing: false,
    ...(manualRoles.value ? { domain_role: 'website' as const } : {}) })
}
function setRole(row: BrandDomainDraft, role: unknown): void {
  if (!manualRoles.value || busy.value || !canEditDomains.value || (role !== 'website' && role !== 'api' && role !== 'ws')) return
  row.domain_role = role
  if (role !== 'website') row.is_primary = false
  if (!draft.value.some(item => item.is_primary)) {
    const website = draft.value.find(item => item.domain_role === 'website')
    if (website) website.is_primary = true
  }
}
function setPrimary(key: number): void {
  if (busy.value || !canEditDomains.value) return
  draft.value.forEach(row => { row.is_primary = row.key === key })
}
function removeDomain(key: number): void {
  if (busy.value || !canEditDomains.value) return
  draft.value = draft.value.filter(row => row.key !== key)
}
function discard(): void { if (!busy.value && selectedSite.value) useSite(selectedSite.value) }
async function confirmSave(): Promise<void> {
  if (!canSaveBrand.value) return
  removalWarning.value = ''
  if (removedDomains.value.length && props.domainRemovalWarning) {
    saving.value = true
    try {
      removalWarning.value = await props.domainRemovalWarning(selectedSiteId.value)
    } catch {
      saveError.value = copy.value.loadFailed
      return
    } finally {
      saving.value = false
    }
    if (disposed || !canSaveBrand.value) return
  }
  confirmVisible.value = true
}
async function submit(): Promise<void> {
  if (!canSaveBrand.value || !selectedSite.value) return
  saving.value = true; saveError.value = ''; uploadFailed.value = false
  const site = selectedSite.value
  const domains = normalizeBrandDomains(draft.value)
  const templateChanged = templateId.value !== savedTemplateId.value
  const brand = site.brand_revision ? { expected_brand_revision: site.brand_revision,
    ...(templateChanged ? { template_id: templateId.value } : {}),
    logo_url: logoUrl.value || null, logo_dark_url: logoDarkUrl.value || null, logo_text: logoText.value.trim() || null, favicon_url: faviconUrl.value || null, color_primary: colorOverride.value } : {}
  try {
    const result = await props.save({ site_id: site.site_id, expected_revision: site.revision, expected_config_version: site.config_version, domains,
      ...(nameChanged.value ? { site_name: siteName.value.trim(), expected_site_name: site.site_name } : {}),
      ...(manualRoles.value ? { expected_roles_revision: site.roles_revision } : {}),
      ...(removingLast.value ? { confirm_remove_last_domain: true as const } : brand) })
    if (disposed) return
    // The server returns the exact revision for the normalized domain set; keep other sites untouched.
    if (result.config_version) site.config_version = result.config_version
    if (nameChanged.value) site.site_name = result.site_name ?? siteName.value.trim()
    site.domains = domains
    if (site.has_unpublished_endpoints) site.has_unpublished_endpoints = false
    if (result.revision) site.revision = result.revision
    if (result.roles_revision) site.roles_revision = result.roles_revision
    if (result.brand_revision) site.brand_revision = result.brand_revision
    site.color_primary = colorOverride.value
    site.logo_text = logoText.value.trim() || null
    if (templateChanged) site.template_id = templateId.value
    Object.assign(site, { logo_url: logoUrl.value || null, logo_dark_url: logoDarkUrl.value || null, favicon_url: faviconUrl.value || null })
    if (result.changed) site.updated_at = result.updated_at ?? new Date().toISOString()
    useSite(site); confirmVisible.value = false
    if (props.fullPage) message.success(english.value ? 'Saved successfully' : '保存成功')
    emit('saved')
  } catch (error) {
    if (!disposed) {
      const response = error as { response?: { data?: { msg?: unknown; data?: { errors?: { site_name?: string[] } } } } }
      const fieldError = response?.response?.data?.data?.errors?.site_name?.[0]
      if (props.allowSiteRename && fieldError) {
        activeTab.value = 'domains'
        siteNameError.value = fieldError
        confirmVisible.value = false
        return
      }
      const reason = response?.response?.data?.msg
      saveError.value = typeof reason === 'string' ? `${reason} ${copy.value.saveFailed}` : copy.value.saveFailed
      if (props.fullPage) message.error(english.value ? 'Save failed. Please try again.' : '保存失败，请重试')
      confirmVisible.value = false
    }
  } finally { if (!disposed) saving.value = false }
}
async function uploadImage(file: File, signal: AbortSignal) {
  if (!props.uploadImage || !selectedSite.value || !editable.value) throw new Error('当前站点不支持图片上传')
  return props.uploadImage(selectedSite.value.site_id, file, signal)
}
async function moveTab(event: KeyboardEvent): Promise<void> {
  if (busy.value) return
  const group = (event.currentTarget as HTMLElement).parentElement
  const direction = event.key === 'ArrowLeft' ? -1 : 1
  selectTab(tabs.value[(tabs.value.indexOf(activeTab.value) + direction + tabs.value.length) % tabs.value.length])
  await nextTick()
  group?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus()
}
function selectTab(tab: BrandTab): void {
  if (busy.value || !tabs.value.includes(tab)) return
  activeTab.value = tab
  if (tab === 'email') emailVisited.value = true
}
function emailSaved(detail: TenantEmailConfig): void {
  if (selectedSite.value && selectedSite.value.site_id === detail.site_id) selectedSite.value.config_version = detail.publication_version
}
function uploadError(error: unknown): void {
  const failure = error as { message?: string; response?: { data?: { msg?: string } } }
  uploadFailed.value = true
  saveError.value = failure?.response?.data?.msg || failure?.message || '图片上传失败，请重试'
}
function beforeUnload(event: BeforeUnloadEvent): void { if (dirty.value || uploading.value) { event.preventDefault(); event.returnValue = '' } }
onMounted(() => { window.addEventListener('beforeunload', beforeUnload); void load() })
onBeforeUnmount(() => { disposed = true; controller?.abort(); window.removeEventListener('beforeunload', beforeUnload) })
defineExpose({ hasUnsavedChanges: dirty, isSaving })
</script>

<template>
  <section class="mm-tenant-brand-settings" :class="{ 'is-page': fullPage }" data-mm-component="tenant-brand-settings" :aria-busy="busy">
    <header v-if="fullPage" class="mm-tenant-brand-settings__header">
      <span class="mm-tenant-brand-settings__icon"><MmIcon name="globe" :size="22" /></span>
      <div><h1>{{ copy.title }}</h1><p>{{ copy.description }}</p></div>
      <div class="mm-tenant-brand-settings__updated"><span><MmIcon name="clock" :size="12" />{{ copy.updated }}</span><time>{{ updatedAt }}</time></div>
    </header>
    <div class="mm-tenant-brand-settings__tabs" role="tablist" :aria-label="copy.title">
      <button v-for="tab in tabs" :id="`${id}-tab-${tab}`" :key="tab" type="button" role="tab"
        :aria-selected="activeTab === tab" :aria-controls="`${id}-panel`" :tabindex="activeTab === tab ? 0 : -1" :disabled="busy"
        @click="selectTab(tab)" @keydown.right.prevent="moveTab" @keydown.left.prevent="moveTab">
        <MmIcon :name="tab === 'domains' ? 'globe' : tab === 'templates' ? 'layout-dashboard' : tab === 'email' ? 'mail' : 'image'" :size="16" />{{ tab === 'domains' ? copy.tab : tab === 'email' ? (english ? 'Email brand' : '邮件品牌') : copy[tab] }}
        <b v-if="tab === 'domains'" role="status" :aria-label="english ? `Access domain count: ${draft.length}` : `访问域名数量：${draft.length}`">{{ loading || loadFailed ? '—' : draft.length }}</b>
      </button>
    </div>
    <div :id="`${id}-panel`" role="tabpanel" :aria-labelledby="`${id}-tab-${activeTab}`" class="mm-tenant-brand-settings__body">
      <MmLoading v-if="loading" />
      <div v-else-if="loadFailed" role="alert" class="mm-tenant-brand-settings__empty"><p>{{ copy.loadFailed }}</p><MmButton @click="load">{{ copy.reload }}</MmButton></div>
      <div v-else-if="detail" class="mm-tenant-brand-settings__content">
        <label v-if="detail.sites.length > 1" class="mm-tenant-brand-settings__site"><span>{{ copy.site }}</span>
          <MmSelect :model-value="selectedSiteId" :options="siteOptions" :aria-label="copy.site" :disabled="busy" @update:model-value="selectSite(String($event))" />
        </label>
        <p v-if="!detail.sites.length" class="mm-tenant-brand-settings__empty">{{ copy.emptySites }}</p>
        <template v-else>
          <section v-if="allowSiteRename && activeTab === 'domains' && selectedSite" class="mm-tenant-brand-settings__name">
            <label :for="`${id}-site-name`">{{ english ? 'Site name' : '站点名称' }}</label>
            <MmInput :id="`${id}-site-name`" v-model="siteName" name="site_name" :maxlength="128" show-count
              :disabled="busy || !editable" required :status="nameError ? 'error' : undefined"
              :aria-describedby="`${id}-name-hint`" @input="siteNameError = ''" />
            <small :id="`${id}-name-hint`" :role="nameError ? 'alert' : undefined">
              {{ nameError || (english ? 'Site names must be unique, ignoring case.' : '站点名称不可重复，英文不区分大小写。') }}
            </small>
          </section>
          <section v-show="activeTab === 'domains'" :class="{ 'mm-tenant-brand-settings__access': manualDomains }"
            :aria-label="manualDomains ? copy.titleDomains : undefined">
            <div class="mm-tenant-brand-settings__toolbar"><h3>{{ copy.titleDomains }}</h3>
              <MmButton v-if="editable && selectedSite && manualDomains" variant="primary" size="sm" :disabled="busy || draft.length >= 20" @click="addDomain"><template #icon><MmIcon name="plus" :size="14" /></template>{{ copy.add }}</MmButton>
            </div>
            <DomainBindingPanel v-if="!manualDomains && bindingRequest && selectedSite && activeTab==='domains'" :key="selectedSiteId"
              :site-id="selectedSiteId" :request="bindingRequest" :editable="editable" :disabled="busy||dirty" :english="english"
              :domain-removal-warning="domainRemovalWarning"
              :save-quota="saveDomainQuota" :published="selectedSite.domains.map(row=>row.domain)" :config-version="selectedSite.config_version"
              @updated="managedDomains=$event" @publication="load" />
            <p v-if="validationError" class="mm-tenant-brand-settings__validation" role="alert">{{ validationError }}</p>
            <p v-if="!draft.length && (publishedWithoutDomains || !managedDomains.length)" class="mm-tenant-brand-settings__empty">{{ publishedWithoutDomains ? (english ? 'No domain bound' : '未绑定域名') : copy.empty }}</p>
            <MmButton v-if="showDomainRoleSettings && hasRoleToggle && draft.length && editable" size="sm" :aria-expanded="showDomainRoles" @click="showDomainRoles=!showDomainRoles">{{english?'Primary domain settings':'主域名设置'}}</MmButton>
            <fieldset v-if="showDomainRoleSettings" v-show="draft.length && (!hasRoleToggle || showDomainRoles)" class="mm-tenant-brand-settings__domains" :disabled="busy || !editable">
              <legend class="mm-tenant-brand-settings__sr-only">{{ copy.titleDomains }}</legend>
              <div class="brand-domain-frame"><table class="brand-domain-table" :aria-label="copy.titleDomains">
              <thead><tr><th>{{copy.tab}}</th><th v-if="manualRoles">{{english?'Usage':'域名用途'}}</th><th>{{english?'Role':'域名角色'}}</th><th v-if="canEditDomains">{{english?'Actions':'操作'}}</th></tr></thead>
              <tbody><tr v-for="(row, index) in draft" :key="row.key" class="mm-tenant-brand-settings__row">
                <td><label class="mm-tenant-brand-settings__address">
                  <MmInput v-model="row.domain" :aria-label="`${copy.address} ${index + 1}`" :placeholder="manualRoles && row.domain_role !== 'website' ? '192.168.10.240:11011' : 'trade.example.com'" :maxlength="254" :readonly="!editable || !manualDomains" :disabled="busy || !editable">
                    <template #prefix><MmIcon name="globe" :size="15" /></template>
                  </MmInput>
                </label></td>
                <td v-if="manualRoles" class="mm-tenant-brand-settings__usage">
                  <MmSelect :model-value="row.domain_role" :options="roleOptions" :disabled="busy || !canEditDomains"
                    :aria-label="`${english ? 'Domain usage' : '域名用途'} ${index + 1}`" @update:model-value="setRole(row, $event)" />
                </td>
                <td><div v-if="!manualRoles || row.domain_role === 'website'" class="mm-tenant-brand-settings__role">
                  <MmRadio button size="sm" :name="`${id}-primary-domain`" :model-value="primaryKey" :value="row.key" :disabled="busy || !canEditDomains" :aria-label="`${copy.setPrimary} ${row.domain || index + 1}`" @update:model-value="setPrimary(row.key)">
                    {{ row.is_primary ? copy.primary : copy.backup }}
                  </MmRadio>
                </div><span v-else>{{english?'Service':'服务域名'}}</span></td><td v-if="canEditDomains">
                <MmButton v-if="canEditDomains && (manualDomains || !managedDomains.includes(row.domain))" class="mm-tenant-brand-settings__delete" icon-only :aria-label="`${copy.remove} ${row.domain || index + 1}`" :title="copy.remove" :disabled="busy" @click="removeDomain(row.key)"><MmIcon name="trash-2" :size="15" /></MmButton>
                </td></tr></tbody></table></div>
            </fieldset>
          </section>
          <div v-if="selectableThemes.length" v-show="activeTab === 'templates'">
            <fieldset class="mm-tenant-brand-settings__themes" :disabled="busy || !editable || !selectedSite?.brand_revision">
              <legend>{{ english ? 'Website template' : '网站模板' }}</legend>
              <div class="mm-tenant-brand-settings__theme-grid">
                <label v-for="theme in shownThemes" :key="theme.id" class="mm-tenant-brand-settings__theme" :class="{ 'is-selected': templateId === theme.id }">
                  <img :src="theme.preview" :alt="english ? theme.english : theme.name" width="1536" height="736" />
                  <span><input v-model="templateId" type="radio" :name="`${id}-theme`" :value="theme.id" :disabled="!selectableTemplate(theme.id)" /><strong>{{ english ? theme.english : theme.name }}</strong><MmIcon v-if="templateId === theme.id" name="circle-check" :size="16" /></span>
                  <small v-if="!selectableTemplate(theme.id)" class="mm-tenant-brand-settings__hint mm-tenant-brand-settings__theme-note">
                    {{ english ? 'Currently in use · No longer selectable' : '当前使用 · 不可重新选择' }}
                  </small>
                </label>
              </div>
            </fieldset>
          </div>
          <div v-show="activeTab === 'appearance'" class="mm-tenant-brand-settings__identity">
            <section class="mm-tenant-brand-settings__asset mm-brand-theme" :style="{ '--brand-preview-color': validColor ? color : templateColor }">
              <div class="mm-brand-theme__controls">
                <h3>{{ english ? 'Primary color' : '主题色' }}</h3>
                <p class="mm-tenant-brand-settings__hint">{{ english ? 'Template default' : '当前模板默认色' }} · <code>{{ templateColor }}</code></p>
                <fieldset class="mm-brand-color" :disabled="busy || !editable || !selectedSite?.brand_revision">
                  <div class="mm-brand-color__input">
                    <input type="color" :aria-label="english ? 'Pick a color' : '选择主题色'" :value="validColor ? color : templateColor" @input="setColor" />
                    <input type="text" :aria-label="english ? 'Hex color' : '主题色色值'" :value="color" maxlength="7" :aria-invalid="!validColor" @input="setColor" />
                  </div>
                  <MmButton size="sm" :disabled="colorOverride === null || busy || !editable" @click="colorOverride = null">{{ english ? 'Use template default' : '恢复模板默认色' }}</MmButton>
                </fieldset>
                <p v-if="!validColor" class="mm-tenant-brand-settings__validation" role="alert">{{ english ? 'Use #RRGGBB, for example #2457D6.' : '请输入六位十六进制色值，例如 #2457D6。' }}</p>
              </div>
              <figure class="mm-brand-preview">
                <figcaption>{{ english ? 'Site preview' : '站点预览' }}</figcaption>
                <div class="mm-brand-preview__window">
                  <div class="mm-brand-preview__bar">
                    <i class="mm-brand-preview__dots" aria-hidden="true"></i>
                    <div class="mm-brand-preview__tab">
                      <img v-if="faviconUrl" :src="faviconUrl" alt="" />
                      <MmIcon v-else name="globe" :size="13" />
                      <span>{{ siteName.trim() || selectedSite?.site_name }}</span>
                    </div>
                  </div>
                  <div class="mm-brand-preview__header">
                    <div v-if="logoUrl" class="mm-brand-logo-preview">
                      <img :src="logoUrl" alt="Logo" /><span v-if="logoText.trim()" :title="logoText.trim()">{{ logoText.trim() }}</span>
                    </div>
                    <i v-else class="mm-brand-preview__placeholder" aria-hidden="true"></i>
                    <i class="mm-brand-preview__accent" aria-hidden="true"></i>
                  </div>
                </div>
              </figure>
            </section>
            <div class="mm-tenant-brand-settings__image-grid">
              <section class="mm-tenant-brand-settings__asset"><h3>{{ english ? 'Website logo' : '网站 Logo' }}</h3>
                <p class="mm-tenant-brand-settings__hint">{{ english ? 'Used in the site header and brand identity.' : '用于网站页头等品牌展示位置。' }}</p>
                <h4>{{ english ? 'Light theme' : '浅色主题' }}</h4>
                <ContentCoverUpload :key="`${selectedSiteId}-logo`" v-model="logoUrl" :label="english ? 'Website logo' : '网站 Logo'"
                  :disabled="busy || !editable || !props.uploadImage || !selectedSite?.brand_revision" :upload="uploadImage"
                  @busy-change="logoUploading = $event" @start="saveError = ''" @error="uploadError" />
                <h4>{{ english ? 'Dark theme' : '深色主题' }}</h4>
                <ContentCoverUpload :key="`${selectedSiteId}-logo-dark`" v-model="logoDarkUrl" :label="english ? 'Dark theme logo' : '深色主题 Logo'"
                  :disabled="busy || !editable || !props.uploadImage || !selectedSite?.brand_revision" :upload="uploadImage"
                  @busy-change="logoDarkUploading = $event" @start="saveError = ''" @error="uploadError" />
                <label class="mm-brand-logo-label">
                  <span>{{ english ? 'Logo text (optional)' : 'Logo 文字（选填）' }}</span>
                  <MmInput v-model="logoText" :maxlength="64" :disabled="busy || !editable || !selectedSite?.brand_revision"
                    :placeholder="english ? 'Leave blank for logo only' : '留空时只显示 Logo'" />
                </label>
              </section>
              <section class="mm-tenant-brand-settings__asset mm-brand-favicon"><h3>{{ english ? 'Browser tab icon' : '浏览器标签页图标' }}</h3>
                <p class="mm-tenant-brand-settings__hint">{{ english ? 'Use a square image for the browser tab.' : '用于浏览器标签页，建议上传正方形图片。' }}</p>
                <ContentCoverUpload :key="`${selectedSiteId}-favicon`" v-model="faviconUrl" :label="english ? 'Browser tab icon' : '浏览器标签页图标'"
                  :disabled="busy || !editable || !props.uploadImage || !selectedSite?.brand_revision" :upload="uploadImage"
                  @busy-change="faviconUploading = $event" @start="saveError = ''" @error="uploadError" />
              </section>
            </div>
            <p class="mm-tenant-brand-settings__hint mm-brand-note"><MmIcon name="globe" :size="14" />{{ emptyDomainDraft && selectedSite?.config_version === '0' ? (english ? 'Saved as a draft until the first domain is connected.' : '可先保存草稿，接入首个域名后生效。') : (english ? 'Changes take effect after saving and apply to all domains of this site.' : '保存配置后生效，同一站点的所有域名共用。') }}</p>
          </div>
          <TenantEmailSettings v-if="props.email && emailVisited && selectedSite" v-show="activeTab === 'email'"
            :site-id="selectedSite.site_id" :adapter="props.email" :can-edit="editable"
            @state="emailDirty = $event.dirty; emailBusy = $event.busy" @saved="emailSaved" />
        </template>
      </div>
    </div>
    <footer v-if="activeTab !== 'email'" class="mm-tenant-brand-settings__footer">
      <span v-if="loading || loadFailed || !detail" class="mm-tenant-brand-settings__feedback" />
      <span v-else-if="saveError && (!fullPage || uploadFailed)" class="mm-tenant-brand-settings__feedback is-error" role="alert">{{ saveError }}</span>
      <span v-else-if="editable && endpointsPending && !dirty" class="mm-tenant-brand-settings__feedback" role="status">
        {{ english ? 'Save to publish the private service addresses.' : '内网服务地址尚未发布，请保存配置。' }}
      </span>
      <span v-else class="mm-tenant-brand-settings__feedback" role="status"><MmIcon :name="dirty ? 'alert' : 'circle-check'" :size="14" />{{ !editable ? copy.readonly : dirty ? copy.dirty : copy.saved }}</span>
      <MmButton v-if="saveError" :disabled="busy" @click="load">{{ copy.discardReload }}</MmButton>
      <MmButton v-if="fullPage" :disabled="busy || !brandDraftDirty || !editable" @click="discard">{{ copy.discard }}</MmButton>
      <MmButton v-else :disabled="isSaving" @click="emit('close')">{{ editable ? copy.cancel : copy.close }}</MmButton>
      <MmButton v-if="editable" variant="primary" :loading="saving" :disabled="!canSaveBrand" @click="confirmSave">
        <template #icon><MmIcon name="save" :size="14" /></template>
        {{ copy.save }}
      </MmButton>
    </footer>
    <footer v-else-if="!fullPage" class="mm-tenant-brand-settings__footer"><MmButton :disabled="busy" @click="emit('close')">{{ copy.close }}</MmButton></footer>
    <MmDialog v-model="switchVisible" :title="copy.switchTitle" width="400px" :close-on-click-modal="false">
      <template #footer><MmButton @click="switchVisible = false">{{ copy.cancel }}</MmButton><MmButton variant="primary" @click="confirmSwitch">{{ copy.switchSite }}</MmButton></template>
    </MmDialog>
    <MmDialog v-model="confirmVisible" :title="copy.confirm" width="480px" :close-on-click-modal="false" :before-close="() => !saving" :show-close="!saving" :close-on-escape="!saving">
      <p v-if="nameChanged">{{ english ? 'Site name' : '站点名称' }}：{{ selectedSite?.site_name }} → {{ siteName.trim() }}</p>
      <p>{{ removingLast ? (english ? 'Remove the last domain? The site will be kept, but visitors will no longer be able to access it through this domain.' : '确认解绑最后一个域名？站点会保留，但用户将无法通过该域名访问。') : copy.confirmText }}</p>
      <div v-if="removedDomains.length" class="mm-tenant-brand-settings__removed"><strong>{{ copy.removed }}</strong><span v-for="domain in removedDomains" :key="domain">{{ domain }}</span></div>
      <p v-if="removalWarning" class="mm-tenant-brand-settings__validation">{{ removalWarning }}</p>
      <template #footer><MmButton :disabled="saving" @click="confirmVisible = false">{{ copy.cancel }}</MmButton><MmButton variant="primary" :loading="saving" :disabled="saving" @click="submit">{{ copy.confirmSave }}</MmButton></template>
    </MmDialog>
  </section>
</template>

<style src="./tenant-brand.css"></style>
