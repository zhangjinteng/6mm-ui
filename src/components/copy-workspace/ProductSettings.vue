<script setup lang="ts">
import { computed, ref, watch, onMounted, onActivated, onDeactivated } from 'vue'
import { useLocale } from '../../composables/use-locale'
import { settingEnglish } from './settings-locale'
import { MmButton, MmCheckbox, MmDialog, MmIcon, MmInput, MmProTable, MmSelect } from '@work-gpt/6mm-ui'
import type { QueryBarField, QueryBarValue } from '../query-bar'
import SettingSwitch from './SettingSwitch.vue'
import type { TableRow, TableSortState } from '../table'
import type { CopyWorkspaceData } from './data'
import type { Business, SettingsHost, Values, SettingField } from './settings-model'
import { coinEditorFields, games, hasPeriods } from './settings-catalog'
import { commandSender } from './management'

type Limits = {
  enabled: boolean
  periods: number[]
  singleLimit: string | null
  openLimit: string | null
  maxLeverage: number | null
}
type Product = {
  section: string
  version: string
  play: string
  symbol: string
  pair: string
  updatedAt: string | null
  writable: boolean
  pending: boolean
  values: Limits
  caps: Limits
  periodLimits: Record<number, string>
}
type Snapshot = {
  target: string | null
  targets: { id: string; ownerType: string; ownerName: string; homeSiteId: number; agentId: number }[]
  canWrite: boolean
  products: Product[]
  errors: string[]
}
const props = defineProps<{
  host: SettingsHost
  symbolIcon?: (symbol: string) => string | undefined
  load: (view: string, target?: string) => Promise<unknown>
  save?: CopyWorkspaceData['saveManagement']
}>()
const page = 'copy-products'
const names: Record<string, string> = { CONTRACT: '合约', UP_DOWN: games[0], HIGH_LOW: games[1], GRID: games[2] }
const { locale } = useLocale()
const t = (text: string) => (locale.value === 'en-US' ? settingEnglish(text) : text)
const business = ref<Business>('合约')
const game = ref('全部玩法')
const query = ref('')
const status = ref('全部状态')
const notice = ref('')
const error = ref('')
const listFilters = ref<QueryBarValue>({})
const currentPage = ref(1),
  pageSize = ref(20)
const listFields = computed<QueryBarField[]>(() => [
  {
    key: 'business',
    type: 'segmented',
    label: t('业务'),
    width: 108,
    defaultValue: '合约',
    options: options(['合约', '预测']),
  },
  ...(business.value === '预测'
    ? [
        {
          key: 'game',
          type: 'select' as const,
          label: t('预测玩法'),
          width: 128,
          clearable: false,
          defaultValue: '全部玩法',
          options: options(['全部玩法', ...games]),
        },
      ]
    : []),
  { key: 'keyword', type: 'keyword', label: t('搜索币种'), width: 165 },
  {
    key: 'status',
    type: props.host === 'platform' ? 'segmented' : 'select',
    label: t('跟单状态'),
    width: 165,
    clearable: false,
    defaultValue: '全部状态',
    options: [
      { value: '全部状态', label: t(props.host === 'platform' ? '全部' : '全部跟单状态') },
      ...options(['开启', '关闭']),
    ],
  },
])
function filterList(v: QueryBarValue) {
  listFilters.value = v
  business.value = v.business === '预测' ? '预测' : '合约'
  game.value = String(v.game || '全部玩法')
  status.value = String(v.status || '全部状态')
  query.value = String(v.keyword || '')
  currentPage.value = 1
}
function options(values: readonly string[] = []) {
  return values.map((value) => ({ value, label: t(value) }))
}
const cols = (pairs: string[][]) => pairs.map(([key, title]) => ({ key, title: t(title) }))
const coinCols = computed(() =>
  cols([
    ['symbol', '币种'],
    ...(business.value === '预测' ? [['product', '预测玩法']] : []),
    ['periodText', '开放周期'],
    ...(business.value === '合约' ? [['maxLeverage', '最高跟单杠杆']] : []),
    ['maxOrder', business.value === '合约' ? '单笔保证金上限（U）' : '单笔下注上限（U）'],
    ['symbolCap', business.value === '合约' ? '单合约保证金上限（U）' : '单币种未开奖上限（U）'],
    ['updatedAt', '更新时间'],
    ['on', '跟单状态'],
    ['action', '操作'],
  ]).map((c) => ({
    ...c,
    sortable: c.key !== 'action',
    width:
      (
        {
          symbol: 130,
          periodText: 140,
          maxLeverage: 140,
          maxOrder: 175,
          symbolCap: 190,
          updatedAt: 145,
          on: 108,
          action: 56,
        } as Record<string, number>
      )[c.key] ?? 130,
    align: c.key === 'action' ? ('center' as const) : undefined,
    fixed: c.key === 'action' ? ('right' as const) : undefined,
  })),
)
const sorting = ref<TableSortState>({ key: '', order: null })
const collator = computed(() => new Intl.Collator(locale.value, { numeric: true }))
const { busy, submit } = commandSender()
const doc = ref<Snapshot>()
const loading = ref(false)
const editor = ref<Product>()
const draft = ref<Values>({})
const selected = ref<number[]>([])
let revision = 0
let inactive = false
const disabled = computed(() => loading.value || busy.value)
function allowed(row: Product) {
  return !!props.save && !!doc.value?.canWrite && row.writable
}
async function reload(target?: string) {
  const ticket = ++revision
  error.value = notice.value = ''
  loading.value = true
  editor.value = undefined
  if (target !== doc.value?.target) currentPage.value = 1
  try {
    const result = (await props.load(page, target)) as Snapshot
    if (!Array.isArray(result?.products) || !Array.isArray(result.targets) || (target && target !== result.target))
      throw Error()
    if (ticket === revision) doc.value = result
  } catch {
    if (ticket === revision) {
      doc.value = undefined
      error.value = '币种目录读取失败，请重试'
    }
  } finally {
    if (ticket === revision) loading.value = false
  }
}
onMounted(() => reload())
onDeactivated(() => {
  inactive = true
  revision++
  editor.value = undefined
  doc.value = undefined
})
onActivated(() => {
  if (inactive) {
    inactive = false
    void reload()
  }
})

function duration(play: string, seconds: number) {
  return String(play === 'UP_DOWN' ? seconds - 30 : seconds) + '秒'
}
function amount(value: unknown) {
  if (!value) return '—'
  const [whole, part] = String(value).split('.')
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (part ? '.' + part : '')
}
// Preserve the exact decimal strings used by PG, including when sorting.
function decimal(v: unknown) {
  const [i, f = ''] = String(v || '').split('.')
  return i.padStart(20, '0') + f.padEnd(18, '0')
}
function restriction(row: Product) {
  const { values: v, caps: c } = row
  const notes: string[] = []
  if (row.pending) notes.push('待生效')
  if (!row.writable || !doc.value?.canWrite) notes.push('只读')
  const periods = v.periods.filter((n) => c.periods.includes(n))
  if (!c.enabled || (v.enabled && hasPeriods(names[row.play]) && !periods.length)) {
    notes.push('不可新增')
  } else if (v.enabled) {
    if (periods.length < v.periods.length) notes.push('仅 ' + periods.map((n) => duration(row.play, n)).join(' / '))
    if (c.maxLeverage && v.maxLeverage && c.maxLeverage < v.maxLeverage) notes.push('最高 ' + c.maxLeverage + 'x')
    const limits = [c.singleLimit, ...periods.map((n) => row.periodLimits[n])]
      .filter(Boolean)
      .sort((a, b) => decimal(a).localeCompare(decimal(b)))
    if (limits[0] && decimal(limits[0]) < decimal(v.singleLimit)) notes.push('单笔 ≤ ' + limits[0] + ' U')
    if (c.openLimit && (!v.openLimit || decimal(c.openLimit) < decimal(v.openLimit)))
      notes.push('合计 ≤ ' + c.openLimit + ' U')
  }
  return notes.join(' · ')
}
const listRows = computed<TableRow[]>(() => {
  const term = query.value.trim().toUpperCase()
  const rows: TableRow[] = (doc.value?.products ?? [])
    .map((row) => {
      const product = names[row.play],
        v = row.values
      const periodText = hasPeriods(product)
        ? v.periods.map((s) => duration(row.play, s)).join(' / ') || '—'
        : product === '合约'
          ? '永续合约'
          : '原玩法时间窗'
      return {
        id: row.section,
        row,
        product,
        symbol: row.pair,
        periodText,
        maxLeverage: v.maxLeverage,
        maxOrder: v.singleLimit,
        symbolCap: v.openLimit,
        updatedAt: row.updatedAt,
        on: v.enabled ? '开启' : '关闭',
      }
    })
    .filter(
      (r) =>
        (business.value === '合约'
          ? r.product === '合约'
          : r.product !== '合约' && (game.value === '全部玩法' || game.value === r.product)) &&
        (r.symbol.toUpperCase().includes(term) || r.row.symbol.includes(term)) &&
        (status.value === '全部状态' || r.on === status.value),
    )
  const { key, order } = sorting.value
  if (!order) return rows
  const value = (v: unknown) => (['maxOrder', 'symbolCap'].includes(key) ? decimal(v) : String(v ?? ''))
  return rows.sort((a, b) => collator.value.compare(value(a[key]), value(b[key])) * (order === 'asc' ? 1 : -1))
})
watch([listRows, pageSize], () => {
  currentPage.value = Math.min(currentPage.value, Math.max(1, Math.ceil(listRows.value.length / pageSize.value)))
})
function sortCoins(state: TableSortState) {
  sorting.value = state
  currentPage.value = 1
}
const visibleRows = computed<TableRow[]>(() =>
  listRows.value.slice((currentPage.value - 1) * pageSize.value, currentPage.value * pageSize.value),
)
const fields = computed(() =>
  coinEditorFields(
    names[editor.value?.play ?? ''],
    ['on', 'maxLeverage', 'maxOrder', 'symbolCap'].map(
      (key) => ({ key, label: '', initial: '', kind: 'number' }) as SettingField,
    ),
  ),
)
function edit(row: Product) {
  if (disabled.value || !allowed(row)) return
  const v = row.values
  notice.value = error.value = ''
  draft.value = {
    on: v.enabled ? '开启' : '关闭',
    maxLeverage: String(v.maxLeverage ?? ''),
    maxOrder: v.singleLimit ?? '',
    symbolCap: v.openLimit ?? '',
  }
  selected.value = v.periods.filter((n) => row.caps.periods.includes(n))
  editor.value = row
}
async function persist(row: Product, changes: Limits) {
  if (!allowed(row) || !props.save || disabled.value || !doc.value?.target) return
  notice.value = error.value = ''
  const { target } = doc.value
  if (changes.enabled) {
    if (!row.caps.enabled) error.value = '上级或本级未开放'
    else if (hasPeriods(names[row.play]) && !changes.periods.length) error.value = '请至少开放一个原玩法周期'
    else if (!changes.singleLimit || (row.play === 'CONTRACT' ? !changes.maxLeverage : !changes.openLimit))
      error.value = '请先补全币种配置'
    else if (row.play !== 'CONTRACT' && decimal(changes.openLimit) < decimal(changes.singleLimit))
      error.value = '未开奖金额上限不能低于单笔下注上限'
    if (error.value) return
  }
  const ticket = revision
  const ok = await submit(props.save, page, { target, section: row.section, version: row.version, changes })
  if (ticket !== revision) return
  if (!ok) {
    error.value = '保存失败，请检查权限、版本和限制后刷新'
    return
  }
  await reload(target)
  if (doc.value?.target === target) notice.value = '保存成功'
}
function saveEditor() {
  const row = editor.value
  if (!row) return
  const v = draft.value
  if (v.maxLeverage && !/^[1-9]\d{0,9}$/.test(v.maxLeverage)) {
    error.value = '杠杆须为正整数'
    return
  }
  void persist(row, {
    enabled: v.on === '开启',
    singleLimit: v.maxOrder.trim() || null,
    openLimit: v.symbolCap.trim() || null,
    maxLeverage: v.maxLeverage ? Number(v.maxLeverage) : null,
    periods: [...selected.value].sort((a, b) => a - b),
  })
}
function toggle(row: Product) {
  if (!row.updatedAt) {
    edit(row)
    return
  }
  void persist(row, { ...row.values, enabled: !row.values.enabled })
}
</script>
<template>
  <section class="mm-copy-settings copy-products" :class="{ 'copy-config-platform': host === 'platform' }">
    <div class="product-target">
      <label v-if="doc?.target"
        >{{ t('归属') }}
        <select
          v-if="doc.targets.length > 1"
          :value="doc.target"
          :disabled="disabled"
          @change="reload(($event.target as HTMLSelectElement).value)"
        >
          <option v-for="o in doc.targets" :key="o.id" :value="o.id">
            {{ o.ownerType }} · {{ o.ownerName }} {{ o.agentId || o.homeSiteId || '' }}
          </option>
        </select>
        <span v-else>{{ doc.targets[0]?.ownerName }}</span>
      </label>
      <small v-if="doc?.target">{{ t('开关及数值为本级配置，新增仍受上级和原玩法限制。') }}</small>
      <span v-if="loading">{{ t('正在读取币种目录') }}</span>
      <span v-else-if="doc && !doc.target">{{ t('无可用归属或未获授权') }}</span>
      <span v-else-if="doc && !doc.canWrite">{{ t('只读') }}</span>
      <span v-if="doc?.errors.length" role="alert"
        >{{ doc.errors.map((k) => names[k]).join('、') }} {{ t('目录不可用') }}</span
      >
      <span v-if="notice" role="status">{{ t(notice) }}</span>
      <span v-if="error && !editor" role="alert">{{ t(error) }}</span>
      <MmButton v-if="!doc && !loading" @click="reload()">{{ t('重试') }}</MmButton>
    </div>
    <MmProTable
      keep-empty-header
      v-if="doc?.target"
      class="copy-full-list"
      fill-height
      :key="page"
      :aria-label="t('币种配置')"
      :columns="coinCols"
      :data="visibleRows"
      :sort="sorting"
      @sort-change="sortCoins"
      row-key="id"
      :total="listRows.length"
      :query-fields="listFields"
      :filters="listFilters"
      @update:filters="filterList"
      @query="filterList"
      @reset="filterList"
      :columns-configurable="false"
      :filter-drawer="false"
      :refreshable="true"
      @refresh="!disabled && reload(doc.target)"
      :auto-refreshable="false"
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      :empty-text="t(doc.products.length ? '没有符合筛选条件的币种' : '暂无可用币种')"
    >
      <template #cell-symbol="{ row }"
        ><div class="copy-pair">
          <img v-if="symbolIcon?.(row.row.symbol)" :src="symbolIcon(row.row.symbol)" alt="" /><span
            v-else
            class="asset-mark"
            aria-hidden="true"
            >{{ row.symbol[0] }}</span
          ><strong>{{ row.symbol.split('/')[0] }}</strong
          ><small>/{{ row.symbol.split('/')[1] }}</small>
        </div></template
      >
      <template #cell-periodText="{ value }">{{ t(String(value)) }}</template>
      <template #cell-maxLeverage="{ value }">{{ value ? value + 'x' : '—' }}</template>
      <template #cell-maxOrder="{ value }">{{ amount(value) }}</template>
      <template #cell-symbolCap="{ row, value }">{{
        value ? amount(value) : row.product === '合约' ? t('未额外限制') : '—'
      }}</template>
      <template #cell-updatedAt="{ value }">{{
        value ? new Date(String(value)).toLocaleString(locale, { hour12: false }) : '—'
      }}</template>
      <template #cell-on="{ row }">
        <SettingSwitch
          :t="t"
          :value="row.on"
          :label="row.symbol + ' ' + row.product + ' ' + t('跟单状态')"
          :disabled="disabled || !allowed(row.row)"
          @change="toggle(row.row)"
        />
        <small class="restrictions" v-if="restriction(row.row)">{{ t(restriction(row.row)) }}</small>
      </template>
      <template #cell-action="{ row }"
        ><MmButton
          size="sm"
          icon-only
          :title="t('配置')"
          :aria-label="t('配置') + ' ' + row.symbol + ' ' + row.product"
          :disabled="disabled || !allowed(row.row)"
          @click="edit(row.row)"
          ><template #icon><MmIcon name="square-pen" :size="15" /></template></MmButton
      ></template>
    </MmProTable>
    <MmDialog
      overlay-class="copy-coin-overlay"
      panel-class="copy-coin-dialog"
      :subtitle="
        editor &&
        t(
          editor.play === 'CONTRACT'
            ? '只设置该合约的新增限制'
            : editor.play === 'GRID'
              ? '沿用原格子的价格区间和时间窗'
              : '只设置当前游戏、当前币种的新增限制',
        )
      "
      :model-value="!!editor"
      :title="editor && editor.symbol + ' · ' + names[editor.play] + '带单规则'"
      :width="620"
      @update:model-value="!busy && !$event && (editor = undefined)"
    >
      <div v-if="editor" class="mm-copy-settings-editor">
        <p v-if="error" role="alert">{{ t(error) }}</p>
        <p v-if="!editor.caps.enabled">{{ t('上级或本级未开放') }}</p>
        <div class="mm-copy-settings-fields">
          <div v-for="field in fields" :key="field.key" class="mm-copy-settings-field">
            <span>{{ t(field.label) }}</span>
            <MmSelect
              v-if="field.key === 'on'"
              :model-value="draft.on"
              :options="options(['开启', '关闭'])"
              :disabled="busy || field.locked"
              :aria-label="t(field.label)"
              @update:model-value="draft.on = String($event)"
            />
            <MmInput
              v-else
              v-model="draft[field.key]"
              :disabled="busy"
              :aria-label="t(field.label)"
              :placeholder="editor.play === 'CONTRACT' && field.key === 'symbolCap' ? t('不额外限制') : undefined"
            />
            <small v-if="field.hint">{{ t(field.hint) }}</small>
            <small v-if="field.key === 'maxLeverage'">{{ t('最高') }} {{ editor.caps.maxLeverage }}x</small>
            <small v-if="field.key === 'maxOrder' && editor.caps.singleLimit"
              >{{ t('上限') }} {{ editor.caps.singleLimit }} U</small
            >
            <small v-if="field.key === 'symbolCap' && editor.caps.openLimit"
              >{{ t('上限') }} {{ editor.caps.openLimit }} U</small
            >
          </div>
          <fieldset v-if="hasPeriods(names[editor.play])" class="copy-coin-periods">
            <legend>{{ t('可跟单周期') }}</legend>
            <MmCheckbox
              v-for="n in editor.caps.periods"
              :key="n"
              :model-value="selected.includes(n)"
              :disabled="busy"
              @update:model-value="selected = $event ? [...selected, n] : selected.filter((x) => x !== n)"
              >{{ duration(editor.play, n) }} (≤{{ editor.periodLimits[n] }} U)</MmCheckbox
            >
            <small>{{ t('只选择原玩法已有的周期，至少保留一个。') }}</small>
          </fieldset>
        </div>
      </div>
      <template #footer>
        <small class="copy-coin-footer">{{
          t(
            editor?.play === 'CONTRACT'
              ? '仅影响新增交易，已有仓位继续处理。'
              : '超限跳过本笔，不缩小金额；已有订单继续开奖。',
          )
        }}</small>
        <MmButton :disabled="busy" @click="editor = undefined">{{ t('取消') }}</MmButton>
        <MmButton variant="primary" :disabled="busy" @click="saveEditor">{{ t('保存配置') }}</MmButton>
      </template>
    </MmDialog>
  </section>
</template>
<style src="./settings-layout.css"></style>
<style scoped>
.copy-products {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.product-target {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: var(--mm-font-size-sm);
}
.product-target select {
  background: var(--mm-color-panel);
  color: inherit;
  border: 1px solid var(--mm-color-line);
  padding: 6px;
  border-radius: 6px;
}
.restrictions {
  display: block;
  white-space: normal;
  color: var(--mm-color-text-muted);
}
.asset-mark {
  display: inline-grid;
  place-items: center;
  width: 20px;
  height: 20px;
  margin-right: 6px;
  background: var(--mm-color-primary);
  border-radius: 50%;
  color: white;
}
.copy-full-list {
  flex: 1;
  min-height: 0;
}
[role='alert'] {
  color: var(--mm-color-danger);
}
</style>
