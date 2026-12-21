<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLocale } from '../../composables/use-locale'
import { MmProTable } from '../pro-table'
import { MmDrawer } from '../drawer'
import { MmTag } from '../tag'
import type { QueryBarValue } from '../query-bar'
import type { TableRow, TableSortState } from '../table'
import type { CopyWorkspaceData } from './data'
import type { CopyPage } from './navigation'
import QualificationForm from './QualificationForm.vue'
import { recordLayout } from './record-columns'

const props = defineProps<{
  host: CopyWorkspaceData['host']
  page: CopyPage
  reference?: string
  save?: CopyWorkspaceData['saveManagement']
  load: NonNullable<CopyWorkspaceData['queryRecords']>
}>()
const { locale } = useLocale()
const en = computed(() => locale.value === 'en-US')
const title = computed(() => (en.value ? props.page.en : props.page.name))
const layout = computed(() => recordLayout(props.page.id, props.host === 'platform', en.value))
const draft = ref<QueryBarValue>(props.reference ? { keyword: props.reference } : {})
const filters = ref({ ...draft.value })
const sort = ref<TableSortState>({ key: '', order: null })
const pageNo = ref(1)
const size = ref(20)
const rows = ref<TableRow[]>([])
const total = ref(0)
const loading = ref(false)
const failed = ref(false)
const revision = ref(0)
const canWrite = ref(false)
const selected = ref<TableRow>()
function query(value: QueryBarValue) {
  pageNo.value = 1
  draft.value = { ...value }
  filters.value = { ...value }
}
function reset() {
  sort.value = { key: '', order: null }
  query({})
}
watch([sort, size], () => {
  pageNo.value = 1
})
watch(
  [() => props.load, pageNo, size, filters, sort, revision],
  async ([load, page, limit, params, order], _, cleanup) => {
    let active = true
    cleanup(() => {
      active = false
    })
    loading.value = true
    failed.value = false
    selected.value = undefined
    rows.value = []
    try {
      const result = await load({
        view: props.page.id,
        page,
        size: limit,
        filters: { ...params },
        sort: { ...order },
      })
      if (!active) return
      if (!Array.isArray(result.rows) || !Number.isSafeInteger(result.total) || result.total < 0)
        throw new Error('Invalid records')
      canWrite.value = result.canWrite === true
      total.value = result.total
      const last = Math.max(1, Math.ceil(result.total / limit))
      if (page > last) pageNo.value = last
      else rows.value = result.rows
    } catch {
      if (active) {
        failed.value = true
        total.value = 0
      }
    } finally {
      if (active) loading.value = false
    }
  },
  { immediate: true },
)
function tone(value: unknown) {
  if (['ACCEPTED', 'PAID', 'ENABLED', 'ACTIVE', 'RESTORE'].includes(String(value))) return 'success'
  if (['DISQUALIFIED', 'CANCEL', 'JOIN_REJECTED', 'REJECTED'].includes(String(value))) return 'danger'
  if (['DISABLED', 'CLOSED', 'SKIPPED'].includes(String(value))) return 'default'
  return 'warning'
}
</script>

<template>
  <MmProTable
    keep-empty-header
    class="copy-full-list"
    fill-height
    :aria-label="title"
    :columns="layout.columns"
    :data="rows"
    :total="total"
    :loading="loading"
    :error="failed ? (en ? 'Failed to load records' : '记录加载失败') : undefined"
    v-model:sort="sort"
    v-model:current-page="pageNo"
    v-model:page-size="size"
    v-model:filters="draft"
    :query-fields="layout.fields"
    :inline-query-field-keys="layout.fields.map((f) => f.key)"
    :auto-refreshable="false"
    :columns-configurable="false"
    @query="query"
    @reset="reset"
    @refresh="revision++"
    @retry="revision++"
  >
    <template #cell-id="{ row }">
      <button class="record-link" :title="String(row.id)" @click="selected = row">{{ row.id }}</button>
    </template>
    <template #cell-status="{ row }">
      <MmTag size="sm" :type="tone(row.status)">{{ layout.format('status', row.status) }}</MmTag>
    </template>
  </MmProTable>
  <MmDrawer
    :model-value="!!selected"
    :title="title"
    size="min(560px,96vw)"
    @update:model-value="
      (open) => {
        if (!open) selected = undefined
      }
    "
  >
    <dl v-if="selected" class="record-details">
      <template v-for="column in layout.columns" :key="column.key">
        <dt>{{ column.title }}</dt>
        <dd>{{ layout.format(column.key, selected[column.key]) }}</dd>
      </template>
    </dl>
    <QualificationForm v-if="selected && canWrite && save && page.id === 'copy-leaders'" :key="String(selected.id)"
      :row="selected" :platform="host === 'platform'" :save="save" @saved="revision++"/>
  </MmDrawer>
</template>

<style scoped>
.record-link {
  display: block;
  text-align: left;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
  background: none;
  border: 0;
  padding: 0;
  font: inherit;
  color: var(--mm-color-primary);
}
.record-link:hover {
  text-decoration: underline;
}
.record-details {
  display: grid;
  grid-template-columns: minmax(105px, 36%) minmax(0, 1fr);
  gap: 14px;
  margin: 0;
  font-variant-numeric: tabular-nums;
}
.record-details dt {
  color: var(--mm-color-text-muted);
}
.record-details dd {
  margin: 0;
  overflow-wrap: anywhere;
}
</style>
