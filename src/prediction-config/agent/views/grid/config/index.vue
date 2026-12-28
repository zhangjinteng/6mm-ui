<template>
    <section class="grid-config" data-grid-config="agent">

        <el-alert v-if="permissionError" :title="permissionError" type="warning" :closable="false" />
        <el-alert v-else-if="storageError" :title="gridText('storageCorrupt')" type="error" :closable="false" />
        <el-alert v-else-if="foreignPending" :title="gridText('foreignPending')" type="error" :closable="false" />
        <div v-if="error"><el-alert :title="error" type="error" :closable="false" /><el-button :loading="catalogLoading || detailLoading" :disabled="busy || !!pending" @click="refresh">{{ t('predictionPages.retry') }}</el-button></div>
        <el-alert v-if="message" :title="message" :type="messageType" :closable="false" />
        <div v-if="boundPending" class="pending-bar">
            <div><strong>{{ gridText('pendingTitle') }}</strong><small>{{ boundPending.command.site_id }} · {{ boundPending.command.symbol }} · {{ boundPending.command.client_request_id }}</small></div>
            <div class="pending-actions">
                <el-button type="warning" :loading="busy" :disabled="!pendingCanQuery || reviewingRecovery" @click="queryReceipt">{{ gridText('queryReceipt') }}</el-button>
                <el-button v-if="pendingCanRecover || reviewingRecovery" type="warning" :disabled="!pendingCanRecover" @click="recoverOriginal">{{ gridText('recoverOriginal') }}</el-button>
            </div>
        </div>

        <PredictionLoadingRegion :loading="catalogLoading" :hide-content="catalogLoading" min-height="0px" class="grid-loading-region">
        <div class="grid-layout">
            <aside class="symbol-panel">
                <div class="panel-heading"><strong>{{ gridText('tradingPairs') }}</strong><span>{{ gridText('pairCount', { count: filteredProducts.length }) }}</span></div>
                <el-select v-if="sites.length > 1" v-model="siteId" :aria-label="gridText('selectSite')" :disabled="blockingWork" @change="selectSite">
                    <el-option v-for="site in sites" :key="site.site_id" :label="site.site_id" :value="site.site_id" />
                </el-select>
                <p v-if="directoryUnavailable" class="directory-error" role="alert">{{ gridText('directoryUnavailable') }}<el-button link type="primary" :disabled="blockingWork" @click="refresh">{{ t('predictionPages.retry') }}</el-button></p>
                <MmInput v-model="keyword" clearable :placeholder="gridText('searchPairs')" :aria-label="gridText('searchPairs')" />
                <div class="symbol-list">
                    <div v-for="product in filteredProducts" :key="product.symbol" class="symbol-row" :class="{ active: product.symbol === symbol }">
                        <button type="button" class="symbol-button" :disabled="!product.configured || (blockingWork && product.symbol !== symbol)" @click="selectProduct(product.symbol)">
                            <symbol-display :symbol="product.symbol" />
                        </button>
                        <span v-if="!product.configured" class="symbol-unconfigured">{{ gridText('unconfigured') }}</span>
                        <el-switch v-else :model-value="displayEnabled(product)" :disabled="switchDisabled(product)" :aria-label="gridText('enablePair', { symbol: product.symbol })" @change="changeEnabled(product, $event)" />
                        <small v-if="product.symbol === symbol && dirty">{{ gridText('unsaved') }}</small>
                    </div>
                    <el-empty v-if="!catalogLoading && selectedSite && !filteredProducts.length" :description="gridText('noProducts')" :image-size="56" />
                </div>
            </aside>

            <main class="config-panel">
                <el-empty v-if="!catalogLoading && !sites.length && !error" :description="gridText('noSites')" />
                <el-empty v-else-if="selectedSite && !symbol" :description="gridText('selectPair')" />
                <template v-else-if="snapshot && draft">
                    <header class="config-heading">
                        <div><h2>{{ gridText('heading', { symbol: snapshot.symbol }) }}</h2><p data-config-updated-at>{{ gridText('updated', { time: configUpdatedAt }) }}</p><p v-if="sites.length > 1">{{ gridText('currentSite', { site: snapshot.site_id }) }}</p></div>
                        <div class="config-heading__actions"><el-button @click="guideVisible = true">{{ gridText('guideButton') }}</el-button><el-button v-if="canSavePermission" type="primary" :loading="busy" :disabled="!editable" @click="reviewSave">{{ gridText('saveButton') }}</el-button></div>
                    </header>
                    <p v-if="snapshot.requested_agent_id !== '0'" class="parameter-description">{{ gridText('sourceLimits', { source: snapshot.inherited ? gridText('inherited') : gridText('merchant'), rate: snapshot.default_target_rtp ? `${ratioToPercent(snapshot.default_target_rtp)}%` : '—', minimum: snapshot.default_min_order_amount ?? '—', maximum: snapshot.default_max_order_amount ?? '—' }) }}</p>
                    <el-alert v-if="!whiteLabel && snapshot.default_enabled === false" :title="gridText('platformDisabled')" type="info" :closable="false" />
                </template>
                <PredictionLoadingRegion class="grid-config__detail" :loading="detailLoading && !catalogLoading" :hide-content="detailLoading && !snapshot">
                    <template v-if="snapshot && draft">
                        <article v-if="snapshot.layout" class="parameter-card" data-price-precision>
                            <header class="parameter-heading"><h3>{{ gridText('pricePrecision') }}</h3><p class="parameter-description">{{ gridText('platformReadOnly') }}</p></header>
                            <div class="fields"><label><span>{{ gridText('decimals', { value: snapshot.layout.price_decimals == null ? gridText('decimalsUnset') : gridText('decimalPlaces', { count: snapshot.layout.price_decimals }) }) }}</span></label></div>
                        </article>
                        <article class="parameter-card"><header class="parameter-heading"><h3>{{ gridText('odds') }}</h3><p class="parameter-description">{{ gridText('oddsHint') }}</p></header>
                            <div class="fields odds-fields">
                                <label><span>{{ gridText('targetRtp') }}<ParameterHelp :label="gridText('targetRtp')" :help-label="gridText('helpLabel', { label: gridText('targetRtp') })" :content="gridText('rtpExample')" /></span><DecimalInput :input-component="MmInput" v-model="rtpPercent" :disabled="!editable" inputmode="decimal" @input="invalidateMessage"><template #append>%</template></DecimalInput><small>{{ gridText('rtpExample') }}</small></label>
                                <label v-if="canEditMultipliers"><span>{{ gridText('minOdds') }}</span><DecimalInput :input-component="MmInput" v-model="draft.min_multiplier" :disabled="!editable" inputmode="decimal" @input="invalidateMessage"><template #append>x</template></DecimalInput></label>
                                <label v-if="canEditMultipliers"><span>{{ gridText('maxOdds') }}</span><DecimalInput :input-component="MmInput" v-model="draft.max_multiplier" :disabled="!editable" inputmode="decimal" @input="invalidateMessage"><template #append>x</template></DecimalInput></label>
                            </div>
                        </article>
                        <article class="parameter-card"><header class="parameter-heading"><h3>{{ gridText('limits') }}</h3><p class="parameter-description">{{ gridText('ordersPerCell', { symbol: snapshot.symbol }) }}</p></header>
                            <div class="fields limit-fields">
                                <label><span>{{ gridText('minStake') }}<ParameterHelp :label="gridText('minStake')" :help-label="gridText('helpLabel', { label: gridText('minStake') })" :content="gridText('minStakeHelp')" /></span><DecimalInput :input-component="MmInput" v-model="draft.min_order_amount" :disabled="!editable" inputmode="decimal" @input="invalidateMessage"><template #append>USDT</template></DecimalInput></label>
                                <label><span>{{ gridText('maxStake') }}<ParameterHelp :label="gridText('maxStake')" :help-label="gridText('helpLabel', { label: gridText('maxStake') })" :content="gridText('maxStakeHelp')" /></span><DecimalInput :input-component="MmInput" v-model="draft.max_order_amount" :disabled="!editable" inputmode="decimal" @input="invalidateMessage"><template #append>USDT</template></DecimalInput></label>
                            </div>
                        </article>
                        <el-alert v-if="!canSavePermission" :title="gridText('readOnly')" type="info" :closable="false" />
                    </template>
                </PredictionLoadingRegion>
            </main>
        </div>
        </PredictionLoadingRegion>
        <GridGuide v-model="guideVisible" />
    </section>
</template>

<script setup lang="ts">
import { ElAlert, ElButton, ElSelect, ElOption, ElSwitch, ElEmpty } from 'element-plus'
import { MmInput } from '../../../../ui'
import PredictionLoadingRegion from '../../../../platform/views/prediction/components/PredictionLoadingRegion.vue'

import { useAgentConfigRuntime, useConfigLocale } from '../../../../runtime'
const { t, te, locale } = useConfigLocale()
const gridText = (key: string, params?: Record<string, string | number>) => t(`predictionPages.gridConfig.${key}`, params)
const { initializeGridSite, initializeGridMerchant, gridConfigSymbols: readSymbolDirectory, gridConfigCatalog, gridConfigReceipt, gridConfigSite, saveGridConfig } = useAgentConfigRuntime().grid

import { timestamp as formatConfigTime } from '../../prediction/shared/format'
import DecimalInput from '../../../../platform/views/prediction/components/DecimalInput.vue'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useConfigBeforeLeave as onBeforeRouteLeave } from '../../../../runtime'
import { ElMessage, ElMessageBox } from 'element-plus'
import ParameterHelp from '../../../../platform/views/prediction/components/ParameterHelp.vue'
import GridGuide from '../../../../platform/views/prediction/components/GridGuide.vue'
import { useConfigSymbol } from '../../../../runtime'
const SymbolDisplay = useConfigSymbol()
import { useConfigUser as useUserStore } from '../../../../runtime'
import type { AgentGridCatalog as GridCatalog } from '../../../../runtime'
import { attemptPending, isUnconfirmedReceipt, captureSaveReview, makeCommand, normalizeSnapshotForTarget, pendingForActor, percentToRatio, persistReviewedCommand, ratioToPercent, secureRequestId, SelectionGate, type GridCommand, type GridSnapshot, type PendingGridCommand } from './model'
import { mergeGridDirectory } from './directory'
import type { OwnerActor } from '../../../api/prediction/owner-types'
import { gridPendingStorage } from './pending-scope'
const props = defineProps<{ actor?: OwnerActor }>()
const whiteLabel = computed(() => props.actor?.kind === 'SITE')
const journal = () => gridPendingStorage(sessionStorage, props.actor)
const user = useUserStore()
const can = (permission: string) => user.perms.includes('*') || user.perms.includes(permission)
const canRead = computed(() => can('prediction_config:lists') && (!whiteLabel.value || (user.userInfo.can_manage_prediction_config === true && props.actor?.operator_id === String(user.userInfo.id))))
const canSavePermission = canRead
const operator = computed(() => {
    const value = String(user.userInfo.id || '')
    return /^[1-9]\d*$/.test(value) ? value : ''
})
const sessionKey = computed(() => `${operator.value}:${user.token ?? ''}:${props.actor?.kind ?? ''}:${props.actor?.tenant_id ?? ''}:${props.actor?.config_site_id ?? ''}`)
const sites = ref<GridCatalog['sites']>([])
const siteId = ref('')
const symbol = ref('')
const keyword = ref('')
const snapshot = ref<GridSnapshot | null>(null)
const draft = ref<GridSnapshot | null>(null)
const rtpPercent = ref('')
const reason = ref('通过预测网格配置页面保存配置')
const guideVisible = ref(false)
const catalogReady = ref(false)
const catalogLoading = ref(false)
const detailLoading = ref(false)
const busy = ref(false)
const getError = ref<() => string>()
const error = computed(() => getError.value?.() ?? '')
const getMessage = ref<() => string>()
const message = computed(() => getMessage.value?.() ?? '')
const messageType = ref<'success' | 'warning' | 'info'>('info')
const pending = ref<PendingGridCommand | null>(null)
const storageError = ref(false)
const recoverablePending = ref('')
const reviewingRecovery = ref(false)
const catalogGate = new SelectionGate()
const detailGate = new SelectionGate()
const writeGate = new SelectionGate()
let detailTask: Promise<void> | undefined
let writeGeneration = 0

const permissionError = computed(() => !canRead.value ? gridText('readDenied') : !operator.value ? gridText('operatorUnknown') : '')
const selectedSite = computed(() => sites.value.find(site => site.site_id === siteId.value))
const canEditMultipliers = computed(() => whiteLabel.value && selectedSite.value?.can_edit_limits === true)
const directorySymbols = ref<string[]>([])
const directoryUnavailable = ref(false)
const products = computed(() => mergeGridDirectory(selectedSite.value?.products ?? [], directorySymbols.value, whiteLabel.value))
const filteredProducts = computed(() => {
    const query = keyword.value.trim().toUpperCase()
    return products.value.filter(product => !query || product.symbol.includes(query))
})
const dirty = computed(() => {
    if (!snapshot.value || !draft.value) return false
    try {
        return ratioToPercent(snapshot.value.target_rtp) !== rtpPercent.value ||
            ['enabled', 'min_multiplier', 'max_multiplier', 'min_order_amount', 'max_order_amount'].some(key => snapshot.value![key as keyof GridSnapshot] !== draft.value![key as keyof GridSnapshot])
    } catch { return true }
})
const pendingState = computed(() => pending.value ? (pending.value.operator_id === operator.value ? 'bound' : 'foreign') : 'none')
const boundPending = computed(() => pendingState.value === 'bound' ? pending.value : null)
const foreignPending = computed(() => pendingState.value === 'foreign')
const blockingWork = computed(() => dirty.value || !!pending.value || busy.value)
const editable = computed(() => canRead.value && canSavePermission.value && !!selectedSite.value?.can_edit && !!operator.value && !!snapshot.value && !pending.value && !storageError.value && !detailLoading.value && !busy.value)
// A hidden product must not prevent receipt recovery; the server rechecks the original actor and site.
const pendingCanQuery = computed(() => !!boundPending.value && canRead.value && canSavePermission.value && sites.value.some(site => site.site_id === boundPending.value!.command.site_id && site.can_edit))

const pendingCanRecover = computed(() => pendingCanQuery.value && catalogReady.value && !catalogLoading.value && !detailLoading.value && !busy.value && !storageError.value && !reviewingRecovery.value && recoverablePending.value === JSON.stringify(boundPending.value))

function errorText(value: unknown) {
    const problem = value as { message?: string; error_code?: string }
    const code = problem?.error_code || problem?.message
    const key = `predictionPages.gridConfig.errors.${code}`
    if (code && /^[A-Z0-9_]+$/.test(code) && te(key)) return t(key)
    const detail = problem?.message
    const message = detail && !(locale.value === 'en-US' && /\p{Script=Han}/u.test(detail)) ? detail : gridText('requestFailed')
    return [message, problem?.error_code].filter(Boolean).join(' · ')

}
// Grid versions take effect immediately at the authoritative database write time.
const configUpdatedAt = computed(() => {
    const times = [snapshot.value?.effective_from_ms, snapshot.value?.layout?.effective_from_ms].filter((value): value is string => typeof value === 'string' && /^[1-9][0-9]*$/.test(value))
    const latest = times.reduce((a, b) => BigInt(a) > BigInt(b) ? a : b, '0')
    return latest === '0' ? gridText('notProvided') : formatConfigTime(latest, locale.value)
})
function normalizeCatalog(value: GridCatalog) {
    if (!value || !Array.isArray(value.sites)) throw new Error('INVALID_SYMBOL_DIRECTORY')
    const seenSites = new Set<string>()
    for (const site of value.sites) {
        if (!site || typeof site.site_id !== 'string' || !site.site_id || site.site_id.trim() !== site.site_id || typeof site.can_edit !== 'boolean' || typeof site.can_edit_limits !== 'boolean' || !Array.isArray(site.products) || seenSites.has(site.site_id)) throw new Error('INVALID_SYMBOL_DIRECTORY')
        seenSites.add(site.site_id)
        const seenProducts = new Set<string>()
        for (const product of site.products) {
            if (!product || typeof product.symbol !== 'string' || !/^[A-Z0-9]{2,32}$/.test(product.symbol) || typeof product.enabled !== 'boolean' || typeof product.default_enabled !== 'boolean' || seenProducts.has(product.symbol)) throw new Error('INVALID_SYMBOL_DIRECTORY')
            seenProducts.add(product.symbol)
        }
    }
    return value.sites.filter(site => !whiteLabel.value || site.site_id === props.actor?.config_site_id).map(site => ({...site, products: site.products.filter(product => whiteLabel.value || product.default_enabled)}))
}
function syncPending() {
    try {
        const state = pendingForActor(journal(), operator.value)
        pending.value = state.pending ?? null
        storageError.value = false
    } catch {
        storageError.value = true
        pending.value = null
    }
}
function currentKey() { return `${sessionKey.value}:${siteId.value}:${symbol.value}` }
function clearEditor() {
    detailGate.close()
    snapshot.value = null
    draft.value = null
    rtpPercent.value = ''
    reason.value = '通过预测网格配置页面保存配置'
    detailLoading.value = false
}
async function loadCatalog(preferredTarget?: GridCommand) {
    catalogReady.value = false
    catalogGate.close()
    writeGate.close()
    recoverablePending.value = ''
    clearEditor()
    sites.value = []
    directorySymbols.value = []
    directoryUnavailable.value = false
    siteId.value = ''
    symbol.value = ''
    keyword.value = ''
    getError.value = undefined
    getMessage.value = undefined
    syncPending()
    if (permissionError.value || storageError.value) return
    const read = catalogGate.next(sessionKey.value)
    catalogLoading.value = true
    try {
        if (whiteLabel.value) {
            if (!initializeGridSite || !props.actor?.config_site_id) throw Error('SITE_UNAVAILABLE')
            if (!boundPending.value) await initializeGridSite(props.actor.config_site_id, read.signal)
        } else { await initializeGridMerchant(read.signal) }
        if (!read.current(sessionKey.value)) return
        const [catalog, directory] = await Promise.allSettled([gridConfigCatalog(read.signal), readSymbolDirectory(read.signal)])
        if (!read.current(sessionKey.value)) return
        if (directory.status === 'fulfilled' && Array.isArray(directory.value) && directory.value.every(value => typeof value === 'string')) {
            directorySymbols.value = directory.value
        } else {
            directoryUnavailable.value = true
        }
        if (catalog.status === 'rejected') throw catalog.reason
        sites.value = normalizeCatalog(catalog.value)
        catalogReady.value = true
        const pendingTarget = boundPending.value ?? (preferredTarget ? { command: preferredTarget } : null)
        const wantedSite = pendingTarget && sites.value.some(site => site.site_id === pendingTarget.command.site_id) ? pendingTarget.command.site_id : sites.value[0]?.site_id || ''
        siteId.value = wantedSite
        const site = sites.value.find(entry => entry.site_id === wantedSite)
        const wantedSymbol = pendingTarget && pendingTarget.command.site_id === wantedSite && site?.products.some(product => product.symbol === pendingTarget.command.symbol) ? pendingTarget.command.symbol : products.value.find(product => product.configured)?.symbol || ''
        symbol.value = wantedSymbol
        if (wantedSymbol) detailTask = loadDetail()
    } catch (problem) {
        if (read.current(sessionKey.value)) getError.value = () => errorText(problem)
    } finally {
        if (read.current(sessionKey.value)) catalogLoading.value = false
    }
}
function selectSite(value: string) {
    if (blockingWork.value) return
    clearEditor()
    siteId.value = value
    symbol.value = products.value.find(product => product.configured)?.symbol || ''
    if (symbol.value) detailTask = loadDetail()
}
function selectProduct(value: string) {
    if (value === symbol.value || blockingWork.value || !selectedSite.value?.products.some(product => product.symbol === value)) return
    clearEditor()
    symbol.value = value
    detailTask = loadDetail()
}
async function loadDetail() {
    clearEditor()
    if (!canRead.value || !siteId.value || !symbol.value) return
    const requestedSite = siteId.value
    const requestedSymbol = symbol.value
    const key = currentKey()
    const read = detailGate.next(key)
    detailLoading.value = true
    try {
        const value = await gridConfigSite(requestedSite, requestedSymbol, read.signal)
        if (!read.current(currentKey())) return
        const result = normalizeSnapshotForTarget(value, requestedSite, requestedSymbol)
        if (whiteLabel.value && result.requested_agent_id !== '0') throw Error('CONFIG_IDENTITY_REQUIRED')
        snapshot.value = result
        draft.value = structuredClone(result)
        rtpPercent.value = ratioToPercent(result.target_rtp)
    } catch (problem) {
        if (read.current(currentKey())) getError.value = () => errorText(problem)
    } finally {
        if (read.current(currentKey())) detailLoading.value = false
    }
}
function displayEnabled(product: { symbol: string; enabled: boolean }) {
    return product.symbol === symbol.value && draft.value ? draft.value.enabled && (whiteLabel.value || draft.value.default_enabled !== false) : product.enabled
}
function switchDisabled(product: { symbol: string }) {
    return (!whiteLabel.value && product.symbol === symbol.value && snapshot.value?.default_enabled === false) || !selectedSite.value?.products.some(item => item.symbol === product.symbol) || !canSavePermission.value || !selectedSite.value?.can_edit || detailLoading.value || busy.value || !!pending.value || storageError.value || (dirty.value && product.symbol !== symbol.value)
}
async function changeEnabled(product: { symbol: string }, value: unknown) {
    if (typeof value !== 'boolean' || switchDisabled(product)) return
    if (product.symbol !== symbol.value) {
        selectProduct(product.symbol)
        await detailTask
    }
    if (draft.value && draft.value.symbol === product.symbol && !switchDisabled(product)) {
        draft.value.enabled = value
        invalidateMessage()
    }
}
function invalidateMessage() {
    getMessage.value = undefined
}
async function reviewSave() {
    if (!editable.value || !snapshot.value || !draft.value || !operator.value) return
    let command
    try {
        command = makeCommand(snapshot.value, { ...draft.value, target_rtp: percentToRatio(rtpPercent.value) }, reason.value, secureRequestId(), canEditMultipliers.value, false)
    } catch (problem) {
        if (problem instanceof Error && problem.message === 'EMPTY_CHANGES') {
            getMessage.value = undefined
            ElMessage.success(gridText('saved'))
            return
        }
        messageType.value = 'warning'
        getMessage.value = () => errorText(problem)
        return
    }
    const review = captureSaveReview(operator.value, command)
    try {
        await ElMessageBox.confirm(gridText('confirmChanges', { site: command.site_id, symbol: command.symbol, count: Object.keys(command.changes).length }), gridText('confirmTitle'), { type: 'warning', confirmButtonText: gridText('confirmSave'), cancelButtonText: t('predictionPages.cancel') })
    } catch { return }
    syncPending()
    if (!editable.value || !snapshot.value || !draft.value) {
        messageType.value = 'warning'
        getMessage.value = () => gridText('saveCancelled')
        return
    }
    let currentCommand
    try {
        currentCommand = makeCommand(snapshot.value, { ...draft.value, target_rtp: percentToRatio(rtpPercent.value) }, reason.value, review.command.client_request_id, canEditMultipliers.value, false)
    } catch {
        messageType.value = 'warning'
        getMessage.value = () => gridText('saveCancelled')
        return
    }
    let original: PendingGridCommand
    try {
        original = persistReviewedCommand(journal(), review, operator.value, currentCommand)
        syncPending()
    } catch (problem) {
        if ((problem as Error)?.message === 'STALE_CONFIRMATION') {
            messageType.value = 'warning'
            getMessage.value = () => gridText('saveCancelled')
            return
        }
        storageError.value = true
        return
    }
    void send(original, 'save')
}
async function queryReceipt() {
    syncPending()
    if (!boundPending.value || !pendingCanQuery.value || busy.value || reviewingRecovery.value) return
    void send(boundPending.value, 'receipt')
}
async function recoverOriginal() {
    syncPending()
    if (!pendingCanRecover.value || !boundPending.value) return
    const original = boundPending.value
    reviewingRecovery.value = true
    try {
        await ElMessageBox.confirm(gridText('recoverPrompt', { site: original.command.site_id, symbol: original.command.symbol, id: original.command.client_request_id }), gridText('recoveryTitle'), { type: 'warning', confirmButtonText: gridText('confirmRecovery'), cancelButtonText: t('predictionPages.cancel') })
    } catch { return }
    finally { reviewingRecovery.value = false }
    syncPending()
    if (!pendingCanRecover.value || JSON.stringify(original) !== JSON.stringify(boundPending.value)) {
        messageType.value = 'warning'
        getMessage.value = () => gridText('recoveryCancelled')
        return
    }
    await send(original, 'recover')
}
async function send(original: PendingGridCommand, mode: 'save' | 'receipt' | 'recover') {
    const generation = ++writeGeneration
    const key = currentKey()
    const owner = writeGate.next(key)
    busy.value = true
    recoverablePending.value = ''
    getMessage.value = undefined
    try {
        const result = await attemptPending(journal(), original, mode, (route, command) => route === 'save' ? saveGridConfig(command) : gridConfigReceipt(command))
        if (!owner.current(currentKey())) return
        syncPending()
        if (result.status === 'success') {
            const savedOperator = operator.value
            reason.value = '通过预测网格配置页面保存配置'
            busy.value = false
            await loadCatalog()
            if (savedOperator === operator.value) {
                messageType.value = 'warning'
                getMessage.value = error.value ? () => gridText('savedRefreshFailed') : undefined
                if (!error.value) ElMessage.success(gridText('saved'))
            }
        } else if (mode === 'recover' && result.status === 'rejected' && (result.error as { error_code?: string })?.error_code === 'VERSION_CONFLICT') {
            if (!result.journalCleared || pending.value || storageError.value) {
                messageType.value = 'warning'
                getMessage.value = () => gridText('localRecordChanged')
            } else {
                const savedOperator = operator.value
                await loadCatalog(original.command)
                if (siteId.value && symbol.value && detailTask) await detailTask
                if (savedOperator === operator.value) {
                    messageType.value = 'warning'
                    const targetVisible = siteId.value === original.command.site_id && symbol.value === original.command.symbol && sites.value.some(site => site.site_id === original.command.site_id && site.products.some(product => product.symbol === original.command.symbol))
                    const refreshFailed = !!error.value || !snapshot.value
                    getMessage.value = () => gridText('superseded', { details: !targetVisible ? gridText('targetHidden', { site: original.command.site_id, symbol: original.command.symbol }) : refreshFailed ? gridText('refreshFailed') : gridText('useLatest') })
                }
            }
        } else {
            messageType.value = result.status === 'unknown' ? 'warning' : 'info'
            if (mode === 'receipt' && isUnconfirmedReceipt(result.error) && JSON.stringify(boundPending.value) === JSON.stringify(original)) {
                recoverablePending.value = JSON.stringify(original)
                getMessage.value = () => gridText('receiptMissing')
            } else if (mode === 'recover') {
                getMessage.value = () => gridText('recoveryPending', { error: errorText(result.error) })
            } else {
                getMessage.value = () => result.status === 'unknown' ? gridText('requestUnconfirmed') : gridText('saveRejected', { error: errorText(result.error) })
            }
        }
    } catch (problem) {
        if (owner.current(currentKey())) {
            syncPending()
            messageType.value = 'warning'
            getMessage.value = () => gridText('pendingError', { error: errorText(problem) })
        }
    } finally {
        if (generation === writeGeneration) {
            busy.value = false
            syncPending()
        }
    }
}
async function confirmLeave() {
    if (!blockingWork.value) return true
    try {
        await ElMessageBox.confirm(gridText('leavePrompt'), gridText('leaveTitle'), { type: 'warning' })
        return true
    } catch { return false }
}
function editorFingerprint() {
    return JSON.stringify({ operator: operator.value, site: siteId.value, symbol: symbol.value, snapshot: snapshot.value, draft: draft.value, rtp: rtpPercent.value, reason: reason.value })
}
async function refresh() {
    if (busy.value) return
    if (dirty.value) {
        const before = editorFingerprint()
        try {
            await ElMessageBox.confirm(gridText('refreshPrompt'), gridText('refreshTitle'), { type: 'warning' })
        } catch { return }
        if (busy.value || before !== editorFingerprint()) {
            messageType.value = 'warning'
            getMessage.value = () => gridText('refreshCancelled')
            return
        }
    }
    await loadCatalog()
}
function beforeUnload(event: BeforeUnloadEvent) {
    if (!blockingWork.value) return
    event.preventDefault()
    event.returnValue = ''
}
watch(() => [sessionKey.value, canRead.value, canSavePermission.value], () => loadCatalog(), { immediate: true })
onBeforeRouteLeave(confirmLeave)
window.addEventListener('beforeunload', beforeUnload)
onBeforeUnmount(() => {
    recoverablePending.value = ''
    catalogReady.value = false
    catalogGate.close()
    detailGate.close()
    writeGate.close()
    window.removeEventListener('beforeunload', beforeUnload)
})
defineExpose({ hasBlockingWork: blockingWork, confirmLeave, refresh, loading: catalogLoading })
</script>

<style scoped>
.grid-config { display:flex; flex-direction:column; gap:12px; min-height:420px; font-family:Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif; font-size:12px; }
.grid-loading-region { flex:1; min-height:0; }
.grid-layout { display:grid; grid-template-columns:290px minmax(0,1fr); min-height:520px; border:1px solid var(--el-border-color-lighter); border-radius:8px; background:var(--el-bg-color); overflow:hidden; }
.symbol-panel { min-width:0; padding:14px 10px 10px; border-right:1px solid var(--el-border-color-lighter); }
.panel-heading,.config-heading,.pending-bar { display:flex; align-items:center; justify-content:space-between; gap:12px; }
.panel-heading { margin:2px 3px 10px; font-size:13px; font-weight:700; }
.panel-heading span,small { color:var(--el-text-color-secondary); font-size:10px; font-weight:400; }
.symbol-panel > :deep(.mm-input) { margin:0; flex-shrink:0; }
.symbol-list { display:grid; align-content:start; margin-top:8px; gap:6px; max-height:calc(100dvh - 330px); overflow-y:auto; }
.symbol-row { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:0; padding:0; border:1px solid transparent; border-radius:6px; }
.symbol-row.active { border-color:var(--el-color-primary); background:var(--el-color-primary-light-9); box-shadow:inset 2px 0 var(--el-color-primary); }
.symbol-row small { grid-column:1/-1; color:var(--el-color-warning); }
.symbol-row :deep(.el-switch) { margin-right:7px; --el-switch-height:20px; --el-switch-width:34px; --el-switch-button-size:14px; }
.symbol-row :deep(.el-switch__core) { min-width:34px; }
.symbol-button { min-width:0; position:relative; display:grid; align-content:center; gap:2px; padding:5px 7px 5px 41px; min-height:46px; border:0; color:inherit; background:transparent; text-align:left; cursor:pointer; }
.symbol-button:disabled { cursor:not-allowed; }
.symbol-button :deep(.symbol-display__name), .symbol-button :deep(.symbol-cell__text) { color:var(--el-text-color-primary); font-size:11px; font-weight:700; }
.symbol-button :deep(.symbol-display__icon), .symbol-button :deep(.symbol-display__placeholder), .symbol-button :deep(.symbol-cell__icon) { position:absolute; left:7px; top:50%; transform:translateY(-50%); width:26px!important; height:26px!important; flex-basis:26px!important; }
.config-panel { min-width:0; padding:14px; }
.grid-config__detail.is-loading { height:100%; }
.config-heading { flex-wrap:wrap; margin:-14px -14px 12px; padding:18px 16px; border-bottom:1px solid var(--el-border-color-lighter); }
.config-heading h2 { font-size:15px; font-weight:700; line-height:19px; }
.config-heading p { margin-top:4px; color:var(--el-text-color-secondary); font-size:10px; }
.config-heading__actions { display:flex; flex-wrap:wrap; gap:8px; }
.config-heading__actions .el-button { height:30px; padding:5px 10px; border-radius:6px; font-size:10px; font-weight:650; }
.config-heading__actions .el-button--primary { font-weight:650; }
.config-heading__actions .el-button + .el-button { margin-left:0; }
h2,h3,p { margin:0; }
.parameter-card { margin-top:10px; border:1px solid var(--el-border-color-lighter); border-radius:8px; overflow:hidden; }
.parameter-heading { padding:12px; border-bottom:1px solid var(--el-border-color-lighter); }
.parameter-heading h3 { font-size:12px; font-weight:700; line-height:16px; }
.parameter-description { margin:3px 0 0; color:var(--el-text-color-secondary); font-size:10px; line-height:14px; }
.fields { display:grid; gap:12px; padding:12px; }
.odds-fields { grid-template-columns:repeat(2,minmax(0,1fr)); }
.limit-fields { grid-template-columns:repeat(2,minmax(0,1fr)); }
.fields label { min-width:0; }
.fields label>span:not(.mm-input) { display:block; margin-bottom:6px; color:var(--el-text-color-primary); font-size:10px; font-weight:650; line-height:14px; }
.fields small { display:block; margin-top:6px; font-size:10px; line-height:16px; }
.layout-notice { padding:0 12px 12px; color:var(--el-text-color-secondary); font-size:10px; line-height:16px; }
.directory-error { color:var(--el-color-warning); font-size:11px; line-height:1.6; }
.symbol-unconfigured { color:var(--el-text-color-secondary); font-size:11px; }
.pending-bar { flex-wrap:wrap; padding:12px 16px; border:1px solid var(--el-color-warning-light-5); border-radius:8px; background:var(--el-color-warning-light-9); }
.pending-actions { display:flex; flex-wrap:wrap; gap:8px; }
.pending-actions .el-button { margin-left:0; }
.pending-bar small { display:block; margin-top:5px; overflow-wrap:anywhere; }
/* 桌面配置区与涨跌、自选共用剩余高度，两栏分别滚动。 */
@media (min-width: 761px) {
    .grid-config.grid-mode { flex:1; min-height:0; overflow:hidden; }
    .grid-mode .grid-layout { flex:1; min-height:0; grid-template-rows:minmax(0,1fr); }
    .grid-mode .symbol-panel { display:flex; flex-direction:column; min-height:0; }
    .grid-mode .symbol-panel > :not(.symbol-list) { flex-shrink:0; }
    .grid-mode .symbol-list { flex:1; min-height:0; max-height:none; }
    .grid-mode .config-panel { min-height:0; overflow-y:auto; }
}

@media(max-width:760px){.grid-layout{grid-template-columns:1fr}.symbol-panel{border-right:0;border-bottom:1px solid var(--el-border-color-lighter)}.symbol-list{max-height:220px}.odds-fields,.limit-fields{grid-template-columns:1fr}}



.grid-config :deep(button), .grid-config :deep(input) { font-family:inherit; }
</style>
